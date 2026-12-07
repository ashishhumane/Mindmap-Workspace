from fastapi import APIRouter, Depends

from app.dependencies.auth_dependencies import get_auth_service, require_student
from app.routers.user_router import router as profile_router
from app.schemas.auth_schema import AuthenticatedUser, StudentRegistration
from app.services.auth_service import AuthService


router = APIRouter(prefix="/students", tags=["Students"])
router.include_router(profile_router, dependencies=[Depends(require_student)])


@router.post("/register", response_model=AuthenticatedUser, status_code=201)
def register_student(
    data: StudentRegistration, service: AuthService = Depends(get_auth_service),
) -> AuthenticatedUser:
    return service.register_student(data)
