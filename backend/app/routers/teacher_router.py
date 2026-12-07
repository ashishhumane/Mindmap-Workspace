from fastapi import APIRouter, Depends, HTTPException

from app.dependencies.auth_dependencies import get_auth_service, require_teacher
from app.exceptions.custom_exceptions import TeacherRegistrationDeniedException
from app.routers.user_router import router as profile_router
from app.schemas.auth_schema import AuthenticatedUser, TeacherRegistration
from app.services.auth_service import AuthService


router = APIRouter(prefix="/teachers", tags=["Teachers"])
router.include_router(profile_router, dependencies=[Depends(require_teacher)])


@router.post("/register", response_model=AuthenticatedUser, status_code=201)
def register_teacher(
    data: TeacherRegistration, service: AuthService = Depends(get_auth_service),
) -> AuthenticatedUser:
    try:
        return service.register_teacher(data)
    except TeacherRegistrationDeniedException as exc:
        raise HTTPException(status_code=403, detail=str(exc)) from exc
