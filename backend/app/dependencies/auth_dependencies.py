from fastapi import Depends, HTTPException, Security
from fastapi.security import APIKeyCookie
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.database import get_db
from app.interfaces.auth_repository import AuthRepository
from app.models.auth import Role
from app.repositories.auth_repository import SqlAlchemyAuthRepository
from app.schemas.auth_schema import AuthenticatedUser
from app.services.auth_service import AuthService


SESSION_COOKIE = "session"
session_cookie = APIKeyCookie(name=SESSION_COOKIE, auto_error=False)


def get_auth_repository(db: Session = Depends(get_db)) -> AuthRepository:
    return SqlAlchemyAuthRepository(db)


def get_auth_service(repository: AuthRepository = Depends(get_auth_repository)) -> AuthService:
    teacher_code = settings.TEACHER_REGISTRATION_CODE
    return AuthService(
        repository,
        session_ttl_seconds=settings.SESSION_TTL_SECONDS,
        teacher_code=teacher_code.get_secret_value() if teacher_code else None,
    )


def get_current_user(
    token: str | None = Security(session_cookie),
    service: AuthService = Depends(get_auth_service),
) -> AuthenticatedUser:
    user = service.get_session_user(token)
    if user is None:
        raise HTTPException(status_code=401, detail="Authentication required")
    return user


def require_role(role: Role):
    def get_user(user: AuthenticatedUser = Depends(get_current_user)) -> AuthenticatedUser:
        if user.role != role:
            raise HTTPException(status_code=403, detail=f"{role.value.title()} access required")
        return user

    return get_user


require_teacher = require_role(Role.TEACHER)
require_student = require_role(Role.STUDENT)
