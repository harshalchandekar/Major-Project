import os
import json
import numpy as np
from fastapi import HTTPException
from app.config import MODEL_PATH, CLASS_LABELS_PATH

# Globals
model = None
class_labels = []

def load_model():
    global model, class_labels
    
    # Check if model exists
    if not os.path.exists(MODEL_PATH):
        print(f"WARNING: Model file not found at {MODEL_PATH}. \n     Add your plant_model.keras to the model/ folder.")
        model = None
        # We still try to load labels if possible, but mainly we return here
        return
        
    try:
        # Import tensorflow only when needed to avoid slow startup if model doesn't exist
        import tensorflow as tf
        model = tf.keras.models.load_model(MODEL_PATH)
        
        if os.path.exists(CLASS_LABELS_PATH):
            with open(CLASS_LABELS_PATH, 'r') as f:
                class_labels = json.load(f)
        else:
            print(f"WARNING: Class labels not found at {CLASS_LABELS_PATH}")
            
        print(f"Model loaded successfully. {len(class_labels)} classes.")
    except Exception as e:
        print(f"Error loading model: {e}")
        model = None

def predict(image_array: np.ndarray) -> dict:
    global model, class_labels
    
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Please add plant_model.keras to backend/model/")
        
    try:
        predictions = model.predict(image_array)
        index = int(np.argmax(predictions[0]))
        confidence = float(predictions[0][index])
        
        if index < len(class_labels):
            label = class_labels[index]
        else:
            label = "Unknown"
            
        return {"label": label, "confidence": round(confidence, 4)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during prediction: {e}")
