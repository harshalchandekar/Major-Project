<p align="center">
  <img src="frontend/public/favicon.png" alt="LeafScan AI Logo" width="80" />
</p>

<h1 align="center">LeafScan AI — AI-Powered Plant Disease Recognition</h1>

<p align="center">
  <strong>Upload a leaf photo and get an instant AI-powered diagnosis with cure recommendations in seconds.</strong>
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61dafb?logo=react" alt="React 19" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite" alt="Vite 6" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss" alt="Tailwind CSS v3" /></a>
  <a href="https://fastapi.tiangolo.com/"><img src="https://img.shields.io/badge/Backend-FastAPI-005571?logo=fastapi" alt="FastAPI" /></a>
  <a href="https://www.tensorflow.org/"><img src="https://img.shields.io/badge/ML-TensorFlow-FF6F00?logo=tensorflow" alt="TensorFlow" /></a>
  <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase" alt="Supabase" /></a>
</p>

---

> 💡 **Project Origins:**  
> *LeafScan AI was born from the desire to put plant disease diagnosis in every grower's pocket. By combining a production-grade deep learning model with a clean, mobile-first interface, it bridges the gap between spotting a sick leaf and knowing exactly what to do about it.*

---

## 📸 Visual Showcase

<div align="center">
  <table>
    <tr>
      <td width="50%">
        <h4 align="center">🌿 Landing & Analysis</h4>
        <p align="center"><em>Upload a leaf photo and get an instant AI diagnosis.</em></p>
        <img src="frontend/public/screenshots/scan.png" alt="Scan Page" />
      </td>
      <td width="50%">
        <h4 align="center">📊 Scan History & Results</h4>
        <p align="center"><em>Track your plants' health over time with detailed treatment plans.</em></p>
        <img src="frontend/public/screenshots/history.png" alt="History Page" />
      </td>
    </tr>
  </table>
</div>

---

## ❓ The Problem LeafScan AI Solves

The journey from "this leaf looks off" to "I know exactly what to do" is often stalled by three major friction points:
- 🔍 **The Guessing Game:** Gardeners and farmers waste time and money treating the wrong disease.
- ⏳ **Slow Diagnosis:** Sending samples to a lab or waiting for an agronomist can take days — time a crop doesn't have.
- 📚 **No Actionable Advice:** Even when a disease is identified, clear, step-by-step treatment and prevention guidance is hard to find.

**How LeafScan AI fixes this:**
- **Instant AI Diagnosis:** Upload a leaf photo and get a disease prediction in under two seconds.
- **Complete Care Package:** Every result comes with symptoms, step-by-step treatment, and prevention tips.
- **Persistent History:** All scans are saved to your account so you can track plant health over time.

---

## ✨ Core Features

- 🧠 **Production ML Engine**
  - EfficientNetB4 deep learning model (160×160px input, 39 disease/health classes).
  - Trained on thousands of plant images for high accuracy on common crops.

- 📱 **Modern, Responsive Frontend**
  - React 19 + Vite + TypeScript SPA with Tailwind CSS v3.
  - Glassmorphism UI, Framer Motion animations, mobile-first design.

- 🔐 **Secure Authentication & Storage**
  - Supabase Auth with JWT-based sessions.
  - Private image storage with short-lived signed URLs — images are never world-readable.

- ⚡ **Hardened Backend**
  - Rate limiting (10 requests/minute per IP).
  - Path-traversal protection, MIME type and size validation on uploads.
  - Server-side quarantine when the model file is missing.

- 📈 **Scan History**
  - Every scan saved with disease name, confidence, severity, symptoms, treatment, and prevention.
  - View and clear your history from a dedicated dashboard.

---

## 🧠 What I Learned Building This

Building LeafScan AI required solving several real-world challenges between ML inference and a production web app:

1. **ML Preprocessing Alignment:** Learned to match image preprocessing exactly to how the model was trained (EfficientNetB4 raw `[0, 255]` pixels) — a mismatch here silently destroys accuracy.
2. **Secure File Handling:** Implemented path-traversal sanitization, MIME-type validation, and Supabase signed URLs so user images stay private.
3. **Stateful History:** Used TanStack Query to keep scan history in sync across the app while preserving optimistic UI updates.
4. **Auth & Access Control:** Wired Supabase Auth with protected routes so users only ever see their own scans — never another user's data.
5. **Defensive API Design:** Rate limiting, input validation, and graceful degradation when the model file is absent taught me how to harden a public-facing ML API.

---

## 🛠️ Complete Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React 19 + Vite + TypeScript** | Ultra-fast SPA architecture with modern hydration. |
| **Styling** | **Tailwind CSS v3 + Framer Motion** | Utility-first styling with glassmorphism and motion. |
| **ML Engine** | **TensorFlow + Keras (EfficientNetB4)** | Plant disease classification from leaf images. |
| **Backend** | **Python FastAPI** | High-performance REST API with rate limiting. |
| **Database** | **Supabase (PostgreSQL + Storage)** | Auth, scan history, and signed-image storage. |
| **AI Model** | **EfficientNetB4** | 160×160px input · 39 disease/health classes. |

---

## 🚀 Getting Started Locally

### 1. Prerequisites
- **Python**: `3.11+` or higher
- **Node.js**: `18+` or higher
- **Supabase**: A free account at [https://supabase.com](https://supabase.com)

### 2. Clone & Install
```bash
git clone <your-repo-url>
cd plant-disease-app

# Install Backend Dependencies
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac / Linux
pip install -r requirements.txt

# Install Frontend Dependencies
cd ../frontend
npm install
```

### 3. Environment Configuration

**Backend** — create `backend/.env`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-public-key
SUPABASE_SERVICE_KEY=your-service-role-key
MODEL_PATH=./model/plant_model.keras
CLASS_LABELS_PATH=./model/class_labels.json
MODEL_INPUT_SIZE=160
```

**Frontend** — create `frontend/.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_API_URL=http://localhost:8000
```

> 📦 **Model:** Copy your trained Keras model to `backend/model/plant_model.keras` and update `backend/model/class_labels.json` to match your training label order.

### 4. Run the Application

```bash
# Terminal 1: Backend
cd plant-disease-app/backend
venv\Scripts\activate          # Windows
uvicorn main:app --reload --port 8000

# Terminal 2: Frontend
cd plant-disease-app/frontend
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to start scanning!

| Service | URL |
| :--- | :--- |
| App | http://localhost:5173 |
| API Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/api/health |

---

## 📡 API Reference

| Method | Path | Description |
| :--- | :--- | :--- |
| `POST` | `/api/predict` | Upload a leaf image, run prediction, save to Supabase |
| `GET` | `/api/history` | Fetch all past scans for the authenticated user |
| `DELETE` | `/api/history` | Clear all scan history for the authenticated user |
| `GET` | `/api/health` | Health check + model loaded status |

---

## 🌿 Supported Disease Classes

The model recognizes **39 disease and health classes** across tomato, potato, corn, pepper, apple, grape, and more — including:

| Label | Disease |
| :--- | :--- |
| `Healthy` | Healthy plant |
| `Tomato_Early_Blight` | Alternaria solani |
| `Tomato_Late_Blight` | Phytophthora infestans |
| `Potato_Early_Blight` | Alternaria solani |
| `Potato_Late_Blight` | Phytophthora infestans |
| `Corn_Common_Rust` | Puccinia sorghi |
| `Apple_Scab` | Venturia inaequalis |
| `Grape_Black_Rot` | Guignardia bidwellii |

> See `backend/model/class_labels.json` for the full 39-class list.

---

## 🛡️ Security Features
- Rate limiting (10 req/min per IP) on prediction and auth routes.
- Server-side file validation (MIME type, size limits).
- Path-traversal protection on uploaded filenames.
- Supabase Storage bucket kept private; images served via short-lived signed URLs.
- User-scoped queries — a user can never read or delete another user's scans.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).