import os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from app.routers import predict, history
from app.services import model_service

# Fix for Finding #10: create a rate limiter keyed on the client's IP address.
limiter = Limiter(key_func=get_remote_address)

# Disable interactive docs (/docs, /redoc) and schema (/openapi.json) in production.
# These expose your full API surface publicly — useful locally, dangerous when deployed.
IS_PRODUCTION = os.getenv("ENVIRONMENT", "development").lower() == "production"

app = FastAPI(
    title="LeafScan AI API",
    docs_url=None if IS_PRODUCTION else "/docs",
    redoc_url=None if IS_PRODUCTION else "/redoc",
    openapi_url=None if IS_PRODUCTION else "/openapi.json",
)

# Attach limiter to app state and register the 429 handler
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS middleware — explicit allowlist, no wildcard
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://leafscan-ai-five.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event: load the ML model once at boot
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
