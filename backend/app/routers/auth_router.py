from fastapi import APIRouter, Depends, HTTPException, Response, Security

from app.core.config import settings
from app.dependencies.auth_dependencies import (
    SESSION_COOKIE,
    get_auth_service,
    get_current_user,
    session_cookie,
)
from app.exceptions.custom_exceptions import InvalidCredentialsException
from app.schemas.auth_schema import AuthenticatedUser, Login
from app.services.auth_service import AuthService


router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=AuthenticatedUser)
def login(
    data: Login,
    response: Response,
    previous_token: str | None = Security(session_cookie),
    service: AuthService = Depends(get_auth_service),
) -> AuthenticatedUser:
    try:
        account, token = service.login(data, previous_token)
    except InvalidCredentialsException as exc:
        raise HTTPException(status_code=401, detail=str(exc)) from exc

    response.set_cookie(
        SESSION_COOKIE, token, max_age=settings.SESSION_TTL_SECONDS,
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
    service: AuthService = Depends(get_auth_service),
) -> None:
    service.logout(token)
    response.delete_cookie(
        SESSION_COOKIE, httponly=True, secure=settings.SESSION_COOKIE_SECURE, samesite="strict",
    )
