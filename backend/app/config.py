import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_KEY")
MODEL_PATH = os.getenv("MODEL_PATH", "./model/plant_model.keras")
CLASS_LABELS_PATH = os.getenv("CLASS_LABELS_PATH", "./model/class_labels.json")
MODEL_INPUT_SIZE = int(os.getenv("MODEL_INPUT_SIZE", "160"))
