from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import update
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.dependencies.auth_dependencies import get_current_user
from app.models.user import User
from app.schemas.auth_schema import AuthenticatedUser
from app.schemas.user_schema import UserProfileUpdate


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
    db: Session = Depends(get_db),
) -> AuthenticatedUser:
    result = db.execute(update(User).where(User.id == user.id).values(name=profile.name))
    if result.rowcount != 1:
        raise HTTPException(status_code=404, detail="User profile not found")
    db.commit()
    response.headers["Cache-Control"] = "no-store"
    return user.model_copy(update={"name": profile.name})
