from fastapi import FastAPI

from app.db.database import Base, engine
from app.models import content as _content_models
from app.routers.auth_router import router as auth_router
from app.routers.ollama_router import router as ollama_router
from app.routers.student_router import router as student_router
from app.routers.teacher_router import router as teacher_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="FastAPI Application")

app.include_router(auth_router, prefix="/api/v1")
app.include_router(ollama_router, prefix="/api/v1")
app.include_router(student_router, prefix="/api/v1")
app.include_router(teacher_router, prefix="/api/v1")
