from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.services.supabase_service import supabase

security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Dependency to get the current user from the Supabase JWT token.
    Raises 401 Unauthorized if the token is invalid or missing.
    """
    if not supabase:
        # If Supabase is not configured, we allow requests to pass with a mock user
        # so local testing without auth still works if desired.
        print("WARNING: Supabase not configured. Allowing unauthenticated request.")
        return {"id": "mock-user-id", "email": "mock@example.com"}

    try:
        # Verify the JWT and get the user
        token = credentials.credentials
        user_response = supabase.auth.get_user(token)
        
        if not user_response or not user_response.user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
            
        return {"id": str(user_response.user.id), "email": user_response.user.email}
    except Exception as e:
        print(f"Auth error: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
