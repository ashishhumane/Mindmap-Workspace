from secrets import compare_digest

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.database import get_db
from app.dependencies.auth_dependencies import require_teacher
from app.models.auth import Role
from app.routers.auth_router import register_account
from app.routers.document_upload import router as document_router
from app.routers.user_router import router as profile_router
from app.schemas.auth_schema import AuthenticatedUser, TeacherRegistration


router = APIRouter(prefix="/teachers", tags=["Teachers"])
router.include_router(profile_router, dependencies=[Depends(require_teacher)])
router.include_router(document_router)


@router.post("/register", response_model=AuthenticatedUser, status_code=201)
def register_teacher(
    data: TeacherRegistration, db: Session = Depends(get_db),
) -> AuthenticatedUser:
    configured = settings.TEACHER_REGISTRATION_CODE
    expected = configured.get_secret_value() if configured else ""
    supplied = data.teacher_code.get_secret_value()
    if not expected or not compare_digest(supplied.encode(), expected.encode()):
        raise HTTPException(status_code=403, detail="Valid teacher registration code required")
    return register_account(db, data, Role.TEACHER)
