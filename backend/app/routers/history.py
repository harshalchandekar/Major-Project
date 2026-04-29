from fastapi import APIRouter, Depends
from app.services import supabase_service
from app.dependencies import get_current_user

router = APIRouter()

@router.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("id")
    return supabase_service.get_all_scans(user_id=user_id)

@router.delete("/history")
async def clear_history(current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("id")
    supabase_service.delete_all_scans(user_id=user_id)
    return {"message": "History cleared successfully"}
