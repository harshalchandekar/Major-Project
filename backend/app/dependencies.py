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
        # Supabase not configured — fail closed (never allow unauthenticated requests).
        # Security: do NOT return a mock user; that would bypass all access controls.
        raise HTTPException(
            status_code=503,
            detail="Authentication service unavailable. Please try again later.",
            headers={"WWW-Authenticate": "Bearer"},
        )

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
