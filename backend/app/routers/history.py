from fastapi import APIRouter
from app.services import supabase_service

router = APIRouter()

@router.get("/history")
async def get_history():
    return supabase_service.get_all_scans()

@router.delete("/history")
async def clear_history():
    supabase_service.delete_all_scans()
    return {"message": "History cleared successfully"}
