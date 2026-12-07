from time import time

from fastapi import Depends, HTTPException, Security
from fastapi.security import APIKeyCookie
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import session_digest
from app.db.database import get_db
from app.models.auth import AuthSession, Role, StudentProfile, UserCredential
from app.models.user import User
from app.schemas.auth_schema import AuthenticatedUser


SESSION_COOKIE = "session"
session_cookie = APIKeyCookie(name=SESSION_COOKIE, auto_error=False)


def get_current_user(
    token: str | None = Security(session_cookie),
    db: Session = Depends(get_db),
) -> AuthenticatedUser:
    if token:
        row = db.execute(
            select(User, UserCredential.role, StudentProfile.grade)
            .join(UserCredential, User.id == UserCredential.user_id)
            .join(AuthSession, AuthSession.user_id == UserCredential.user_id)
            .outerjoin(StudentProfile, StudentProfile.user_id == UserCredential.user_id)
            .where(
                AuthSession.token_hash == session_digest(token),
                AuthSession.expires_at > int(time()),
            )
        ).one_or_none()
        if row is not None:
            user, role, grade = row
            return AuthenticatedUser(id=user.id, name=user.name, email=user.email, role=role, grade=grade)
    raise HTTPException(status_code=401, detail="Authentication required")


def require_role(role: Role):
    def get_user(user: AuthenticatedUser = Depends(get_current_user)) -> AuthenticatedUser:
        if user.role != role:
            raise HTTPException(status_code=403, detail=f"{role.value.title()} access required")
        return user

    return get_user


require_teacher = require_role(Role.TEACHER)
require_student = require_role(Role.STUDENT)
