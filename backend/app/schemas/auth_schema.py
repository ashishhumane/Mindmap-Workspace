from pydantic import BaseModel, ConfigDict, EmailStr, Field, SecretStr

from app.models.auth import Role
from app.schemas.user_schema import UserResponse


class Login(BaseModel):
    email: EmailStr
    password: SecretStr = Field(min_length=1, max_length=128)


class Registration(Login):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=1, max_length=100)
    password: SecretStr = Field(min_length=12, max_length=128)


class StudentRegistration(Registration):
    grade: int = Field(strict=True, ge=9, le=10)


class TeacherRegistration(Registration):
    teacher_code: SecretStr = Field(min_length=1, max_length=256)


class AuthenticatedUser(UserResponse):
    role: Role
    grade: int | None = None
