import json
import os
import uuid
from datetime import datetime
from fastapi import APIRouter, Request, UploadFile, File, HTTPException, Depends
from slowapi import Limiter
from slowapi.util import get_remote_address
from app.services import image_service, model_service, supabase_service
from app.dependencies import get_current_user

router = APIRouter()

# Fix for Finding #10: rate limiter shared from the app state (registered in main.py).
# Using a module-level limiter instance that mirrors the one in main.py is the
# recommended slowapi pattern for use with APIRouters.
limiter = Limiter(key_func=get_remote_address)

# Maximum accepted upload size: 10 MB (enforced server-side, not just the frontend)
# Fix for Finding #7: prevents memory exhaustion / DoS via oversized uploads.
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB in bytes

# Load disease info
DISEASE_INFO_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "disease_info.json")
try:
    with open(DISEASE_INFO_PATH, 'r') as f:
        disease_info = json.load(f)
except Exception as e:
    print(f"WARNING: Could not load disease info: {e}")
    disease_info = {}

@router.post("/predict")
@limiter.limit("10/minute")  # Fix #10: max 10 ML inference calls per minute per IP
async def predict_disease(
    request: Request,
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    # 1. Validate file MIME type (server-side)
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Invalid file type. Upload JPG, PNG or WEBP.")

    try:
        user_id = current_user.get("id")

        # 2. Read file bytes with an explicit size ceiling (Fix #7).
        #    We read one byte more than the limit; if we get that many bytes the file
        #    is too large and we reject it before doing any further processing.
        file_bytes = await file.read(MAX_FILE_SIZE + 1)
        if len(file_bytes) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="File too large. Maximum allowed size is 10 MB."
            )

        # 3. Generate sanitized filename and upload to Supabase
        filename = image_service.generate_filename(file.filename or "upload.jpg")
        image_url = supabase_service.upload_image(file_bytes, filename, user_id=user_id)

        # 4. Preprocess image (Pillow validates it is a real image — secondary defense)
        img_array = image_service.preprocess_image(file_bytes)

        # 5. Predict using model
        prediction = model_service.predict(img_array)
        label = prediction["label"]
        confidence = prediction["confidence"]

        # 6. Look up label in disease_info
        info = disease_info.get(label, disease_info.get("Unknown", {}))

        # 7. Determine status
        if "Background_without_leaves" in label:
            status = "no_plant"
        elif "healthy" in label.lower():
            status = "healthy"
        else:
            status = "diseased"

        # 8. Build full response dict
        response_data = {
            "status": status,
            "disease_name": info.get("display_name", label),
            "confidence": confidence,
            "severity": info.get("severity", "unknown"),
            "description": info.get("description", ""),
            "symptoms": info.get("symptoms", []),
            "treatment": info.get("treatment", []),
            "prevention": info.get("prevention", []),
            "image_url": image_url,
        }

        # 9. Save to Supabase
        saved_data = supabase_service.save_scan(response_data, user_id=user_id)

        # If Supabase save failed or isn't set up, add fallback ID/timestamp
        if "id" not in saved_data:
            saved_data["id"] = str(uuid.uuid4())
            saved_data["created_at"] = datetime.now().isoformat()

        return saved_data

    except HTTPException:
        # Re-raise FastAPI/HTTP exceptions without wrapping them
        raise
    except Exception as e:
        # Fix for Finding #5: log the real error server-side but never send internal
        # details (stack traces, file paths, TF internals) back to the HTTP client.
        print(f"Prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail="An internal error occurred while processing the image. Please try again."
        )
