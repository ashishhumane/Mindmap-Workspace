from enum import Enum

from sqlalchemy import CheckConstraint, Enum as SqlEnum, ForeignKey, LargeBinary, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base


class Role(str, Enum):
    STUDENT = "student"
    TEACHER = "teacher"


class UserCredential(Base):
    __tablename__ = "user_credentials"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), primary_key=True)
    password_hash: Mapped[bytes] = mapped_column(LargeBinary(48))
    role: Mapped[Role] = mapped_column(SqlEnum(Role, create_constraint=True))


class StudentProfile(Base):
    __tablename__ = "student_profiles"
    __table_args__ = (CheckConstraint("grade IN (9, 10)", name="student_grade"),)

    user_id: Mapped[int] = mapped_column(ForeignKey("user_credentials.user_id"), primary_key=True)
    grade: Mapped[int] = mapped_column()


class AuthSession(Base):
    __tablename__ = "auth_sessions"

    token_hash: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("user_credentials.user_id"), index=True)
    expires_at: Mapped[int] = mapped_column(index=True)
