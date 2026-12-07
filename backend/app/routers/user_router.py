from fastapi import APIRouter, Depends, HTTPException, Response

from app.dependencies.auth_dependencies import get_current_user
from app.dependencies.user_dependencies import get_user_service
from app.exceptions.custom_exceptions import UserNotFoundException
from app.schemas.auth_schema import AuthenticatedUser
from app.schemas.user_schema import UserProfileUpdate
from app.services.user_service import UserService


router = APIRouter()


@router.get("/me", response_model=AuthenticatedUser)
def get_profile(
    response: Response,
    user: AuthenticatedUser = Depends(get_current_user),
) -> AuthenticatedUser:
    response.headers["Cache-Control"] = "no-store"
    return user


@router.patch("/me", response_model=AuthenticatedUser)
def update_profile(
    profile: UserProfileUpdate,
    response: Response,
    user: AuthenticatedUser = Depends(get_current_user),
    service: UserService = Depends(get_user_service),
) -> AuthenticatedUser:
    try:
        updated = service.update_profile(user, profile)
    except UserNotFoundException as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    response.headers["Cache-Control"] = "no-store"
    return updated
