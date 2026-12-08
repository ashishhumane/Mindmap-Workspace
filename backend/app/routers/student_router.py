from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.dependencies.auth_dependencies import require_student
from app.models.auth import Role
from app.routers.auth_router import register_account
from app.routers.user_router import router as profile_router
from app.routers.student_content import router as content_router
from app.schemas.auth_schema import AuthenticatedUser, StudentRegistration


router = APIRouter(prefix="/students", tags=["Students"])
router.include_router(profile_router, dependencies=[Depends(require_student)])
router.include_router(content_router)


@router.post("/register", response_model=AuthenticatedUser, status_code=201)
def register_student(
    data: StudentRegistration, db: Session = Depends(get_db),
) -> AuthenticatedUser:
    return register_account(db, data, Role.STUDENT, grade=data.grade)
