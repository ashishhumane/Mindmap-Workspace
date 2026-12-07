from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.routers.auth_router import router as auth_router
from app.routers.student_router import router as student_router
from app.routers.teacher_router import router as teacher_router
from app.exceptions.custom_exceptions import (
    UserAlreadyExistsException
)

from app.db.database import Base, engine
from app.models.user import User

Base.metadata.create_all(bind=engine)

app = FastAPI(title="FastAPI Application")

app.include_router(auth_router, prefix="/api/v1")
app.include_router(student_router, prefix="/api/v1")
app.include_router(teacher_router, prefix="/api/v1")


@app.exception_handler(UserAlreadyExistsException)
async def user_exists_handler(
    request: Request,
    exc: UserAlreadyExistsException
):
    return JSONResponse(
        status_code=409,
        content={"detail": str(exc)}
    )
