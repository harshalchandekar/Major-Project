# LeafScan AI — Local Setup Guide

## Overview
LeafScan AI is a full-stack Plant Disease Recognition Web Application.
- **Frontend**: React 18 + Vite + TypeScript + TailwindCSS + Framer Motion
- **Backend**: Python FastAPI + TensorFlow + Supabase
- **Database**: Supabase (PostgreSQL + Storage)

---

## Prerequisites
- Python 3.11+
- Node.js 18+
- A free Supabase account at https://supabase.com

---

## Step 1 — Supabase Setup

### 1a. Create a new project
Go to https://supabase.com → "New Project" → fill in name + password.

### 1b. Create the scans table
Go to **SQL Editor** in the Supabase dashboard and run:

```sql
CREATE TABLE scans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text,
  disease_name text NOT NULL,
  status text NOT NULL CHECK (status IN ('healthy', 'diseased')),
  confidence float NOT NULL,
  severity text,
  description text,
  symptoms jsonb,
  treatment jsonb,
  prevention jsonb,
  created_at timestamptz DEFAULT now()
);
```

### 1c. Create the Storage bucket
1. Go to **Storage** in the Supabase dashboard
2. Click **New Bucket**
3. Name it exactly: `leaf-images`
4. Enable **Public bucket**
5. Click **Save**

### 1d. Copy credentials
Go to **Project Settings → API** and copy:
- **Project URL** (e.g., `https://xxxxxxxxxxx.supabase.co`)
- **anon / public key**
- **service_role key** (under "Service role — secret" — keep this private!)

---

## Step 2 — Add Your Model

1. Copy your trained Keras model to:
   ```
   backend/model/plant_model.keras
   ```

2. Edit `backend/model/class_labels.json` — the order **must match exactly** how your model was trained:
   ```json
   ["Healthy", "Tomato_Early_Blight", "Tomato_Late_Blight", ...]
   ```

> **Note:** If the model file is missing, the backend will still start but `/api/predict` will return HTTP 503 with a clear error message.

---

## Step 3 — Configure Environment Files

### Backend (`backend/.env`)
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-public-key
SUPABASE_SERVICE_KEY=your-service-role-key
MODEL_PATH=./model/plant_model.keras
CLASS_LABELS_PATH=./model/class_labels.json
MODEL_INPUT_SIZE=224
```

### Frontend (`frontend/.env`)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_API_URL=http://localhost:8000
```

---

## Step 4 — Start Backend

Open a terminal and run:

```bash
cd plant-disease-app/backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac / Linux)
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --port 8000
```

You should see: `Uvicorn running on http://0.0.0.0:8000`

---

## Step 5 — Start Frontend

Open a second terminal and run:

```bash
cd plant-disease-app/frontend

npm install
npm run dev
```

You should see: `Local: http://localhost:5173`

---

## Step 6 — Open the App

| Service | URL |
|---------|-----|
| App | http://localhost:5173 |
| API Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/api/health |

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/predict` | Upload image, run prediction, save to Supabase |
| `GET` | `/api/history` | Fetch all past scans |
| `DELETE` | `/api/history` | Clear all scan history |
| `GET` | `/api/health` | Health check + model status |

---

## Supported Disease Classes

| Label | Disease |
|-------|---------|
| `Healthy` | Healthy plant |
| `Tomato_Early_Blight` | Alternaria solani |
| `Tomato_Late_Blight` | Phytophthora infestans |
| `Tomato_Leaf_Mold` | Passalora fulva |
| `Tomato_Septoria_Leaf_Spot` | Septoria lycopersici |
| `Tomato_Spider_Mites_Two_Spotted_Spider_Mite` | Spider mites |
| `Tomato_Target_Spot` | Corynespora cassiicola |
| `Tomato_Yellow_Leaf_Curl_Virus` | TYLCV |
| `Tomato_Mosaic_Virus` | ToMV |
| `Potato_Early_Blight` | Alternaria solani |
| `Potato_Late_Blight` | Phytophthora infestans |
| `Potato_Healthy` | Healthy potato |
| `Corn_Gray_Leaf_Spot` | Cercospora zeae-maydis |
| `Corn_Common_Rust` | Puccinia sorghi |
| `Corn_Northern_Leaf_Blight` | Exserohilum turcicum |
| `Pepper_Bell_Bacterial_Spot` | Xanthomonas campestris |
| `Pepper_Bell_Healthy` | Healthy pepper |
| `Apple_Scab` | Venturia inaequalis |
| `Apple_Black_Rot` | Botryosphaeria obtusa |
| `Apple_Cedar_Apple_Rust` | Gymnosporangium juniperi-virginianae |
| `Grape_Black_Rot` | Guignardia bidwellii |
| `Grape_Esca_Black_Measles` | Trunk disease complex |
| `Grape_Leaf_Blight` | Isariopsis Leaf Spot |

---

## Troubleshooting

**Backend won't start**
- Ensure Python 3.11+ is installed: `python --version`
- Make sure venv is activated before running `uvicorn`

**Model not loaded**
- Verify the file exists at `backend/model/plant_model.keras`
- Check `/api/health` endpoint: `{"status":"ok","model_loaded":false}` means model is missing

**Frontend can't reach backend**
- Confirm backend is running on port 8000
- Check `frontend/.env` has `VITE_API_URL=http://localhost:8000`

**Supabase errors**
- Verify all credentials in `backend/.env` are correct
- Confirm the `scans` table and `leaf-images` bucket exist in your Supabase project
