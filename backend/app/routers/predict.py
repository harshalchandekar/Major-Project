import json
import os
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.services import image_service, model_service, supabase_service
from app.dependencies import get_current_user

router = APIRouter()

# Load disease info
DISEASE_INFO_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "disease_info.json")
try:
    with open(DISEASE_INFO_PATH, 'r') as f:
        disease_info = json.load(f)
except Exception as e:
    print(f"WARNING: Could not load disease info: {e}")
    disease_info = {}

@router.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    # 1. Validate file type
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Invalid file type. Upload JPG, PNG or WEBP.")
        
    try:
        user_id = current_user.get("id", "anonymous")
        
        # 2. Read file bytes
        file_bytes = await file.read()
        
        # 3. Generate filename and upload to Supabase
        filename = image_service.generate_filename(file.filename)
        image_url = supabase_service.upload_image(file_bytes, filename, user_id=user_id)
        
        # 4. Preprocess image
        img_array = image_service.preprocess_image(file_bytes)
        
        # 5. Predict using model
        prediction = model_service.predict(img_array)
        label = prediction["label"]
        confidence = prediction["confidence"]
        
        # 6. Look up label in disease_info
        info = disease_info.get(label, disease_info.get("Unknown"))
        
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
            # If supabase doesn't return an id/created_at due to not being setup, we mock it for frontend
            # Supabase service save_scan will replace these if successful
        }
        
        # 9. Save to Supabase
        saved_data = supabase_service.save_scan(response_data, user_id=user_id)
        
        # If Supabase save failed or isn't set up, add mock ID and timestamp so frontend doesn't break
        if "id" not in saved_data:
            import uuid
            saved_data["id"] = str(uuid.uuid4())
            saved_data["created_at"] = datetime.now().isoformat()
            
        return saved_data
        
    except HTTPException as e:
        raise e
    except Exception as e:
        print(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
