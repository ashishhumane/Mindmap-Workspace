from secrets import token_urlsafe
from time import time

from fastapi import APIRouter, Depends, HTTPException, Response, Security
from sqlalchemy import delete, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import hash_password, session_digest, verify_password
from app.db.database import get_db
from app.dependencies.auth_dependencies import SESSION_COOKIE, get_current_user, session_cookie
from app.models.auth import AuthSession, Role, StudentProfile, UserCredential
from app.models.user import User
from app.schemas.auth_schema import AuthenticatedUser, Login, Registration


router = APIRouter(prefix="/auth", tags=["Authentication"])


def register_account(
    db: Session, data: Registration, role: Role, grade: int | None = None,
) -> AuthenticatedUser:
    email = data.email.lower()
    existing = select(User.id).where(func.lower(User.email) == email).limit(1)
    if db.scalar(existing) is not None:
        raise HTTPException(status_code=409, detail="Email already registered")

    user = User(name=data.name, email=email)
    password_hash = hash_password(data.password.get_secret_value())
    try:
        db.add(user)
        db.flush()
        db.add(UserCredential(user_id=user.id, password_hash=password_hash, role=role))
        if grade is not None:
            db.flush()
            db.add(StudentProfile(user_id=user.id, grade=grade))
        account = AuthenticatedUser(id=user.id, name=user.name, email=email, role=role, grade=grade)
        db.commit()
    except IntegrityError:
        db.rollback()
        if db.scalar(existing) is not None:
            raise HTTPException(status_code=409, detail="Email already registered") from None
        raise
    return account


@router.post("/login", response_model=AuthenticatedUser)
def login(
    data: Login,
    response: Response,
    previous_token: str | None = Security(session_cookie),
    db: Session = Depends(get_db),
) -> AuthenticatedUser:
    row = db.execute(
        select(User, UserCredential, StudentProfile.grade)
        .join(UserCredential, User.id == UserCredential.user_id)
        .outerjoin(StudentProfile, StudentProfile.user_id == UserCredential.user_id)
        .where(User.email == data.email.lower())
    ).one_or_none()
    stored_hash = row[1].password_hash if row is not None else bytes(48)
    if not verify_password(data.password.get_secret_value(), stored_hash) or row is None:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user, credential, grade = row
    account = AuthenticatedUser(
        id=user.id, name=user.name, email=user.email, role=credential.role, grade=grade,
    )
    now = int(time())
    token = token_urlsafe(32)
    ttl = settings.SESSION_TTL_SECONDS
    db.execute(delete(AuthSession).where(AuthSession.expires_at <= now))
    if previous_token:
        db.execute(delete(AuthSession).where(AuthSession.token_hash == session_digest(previous_token)))
    db.add(AuthSession(token_hash=session_digest(token), user_id=user.id, expires_at=now + ttl))
    db.commit()

    response.set_cookie(
        SESSION_COOKIE, token, max_age=ttl,
        httponly=True, secure=settings.SESSION_COOKIE_SECURE, samesite="strict",
    )
    response.headers["Cache-Control"] = "no-store"
    return account


@router.get("/me", response_model=AuthenticatedUser)
def me(
    response: Response,
    user: AuthenticatedUser = Depends(get_current_user),
) -> AuthenticatedUser:
    response.headers["Cache-Control"] = "no-store"
    return user


@router.post("/logout", status_code=204)
def logout(
    response: Response,
    token: str | None = Security(session_cookie),
    db: Session = Depends(get_db),
) -> None:
    if token:
        db.execute(delete(AuthSession).where(AuthSession.token_hash == session_digest(token)))
        db.commit()
    response.delete_cookie(
        SESSION_COOKIE, httponly=True, secure=settings.SESSION_COOKIE_SECURE, samesite="strict",
    )
