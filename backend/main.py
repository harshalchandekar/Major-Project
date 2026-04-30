from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import predict, history
from app.services import model_service

app = FastAPI(title="LeafScan AI API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "https://leafscan-ai-five.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event
@app.on_event("startup")
async def startup_event():
    model_service.load_model()

# Include routers
app.include_router(predict.router, prefix="/api", tags=["predict"])
app.include_router(history.router, prefix="/api", tags=["history"])

@app.get("/api/health")
async def health_check():
    return {
        "status": "ok", 
        "model_loaded": model_service.model is not None
    }
