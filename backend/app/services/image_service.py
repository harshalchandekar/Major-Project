import time
import numpy as np
from PIL import Image
from io import BytesIO
from app.config import MODEL_INPUT_SIZE

def preprocess_image(file_bytes: bytes) -> np.ndarray:
    """
    Reads image bytes, resizes, normalizes, and expands dimensions for model input.

    PREPROCESSING MODE — change PREPROCESS_MODE to match how your model was trained:
      "mobilenet"   → scales to [-1, 1]  — use for MobileNetV2, MobileNetV3
      "efficientnet"→ raw pixels [0, 255] — use for EfficientNetB0-B7
      "divide"      → scales to [0, 1]   — use for custom CNN / VGG / ResNet
    """
    PREPROCESS_MODE = "efficientnet"  # EfficientNetB4: raw [0,255] pixels via tf.keras.applications.efficientnet.preprocess_input

    # Open image
    img = Image.open(BytesIO(file_bytes))

    # Convert to RGB (in case of RGBA or Grayscale)
    img = img.convert('RGB')

    # Resize to match model input shape
    img = img.resize((MODEL_INPUT_SIZE, MODEL_INPUT_SIZE))

    # Convert to numpy float32 array
    img_array = np.array(img, dtype=np.float32)

    if PREPROCESS_MODE == "mobilenet":
        # MobileNetV2/V3 preprocessing: scale to [-1, 1]
        img_array = (img_array / 127.5) - 1.0
    elif PREPROCESS_MODE == "efficientnet":
        # EfficientNet: pass raw [0, 255] values
        pass  # no normalization
    else:
        # Simple divide: scale to [0, 1]
        img_array = img_array / 255.0

    # Expand dimensions to create batch size of 1: (1, H, W, 3)
    img_array = np.expand_dims(img_array, axis=0)

    return img_array


def generate_filename(original_filename: str) -> str:
    """
    Generates a unique filename using a timestamp.
    """
    timestamp = int(time.time())
    # Sanitize original filename (basic)
    safe_name = original_filename.replace(" ", "_").lower()
    return f"scan_{timestamp}_{safe_name}"
