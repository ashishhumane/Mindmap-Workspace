from sqlalchemy import delete, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.exceptions.custom_exceptions import UserAlreadyExistsException
from app.models.auth import AuthSession, Role, StudentProfile, UserCredential
from app.models.user import User
from app.schemas.auth_schema import AuthenticatedUser


def account_from_user(user: User, role: Role, grade: int | None) -> AuthenticatedUser:
    return AuthenticatedUser(id=user.id, name=user.name, email=user.email, role=role, grade=grade)


class SqlAlchemyAuthRepository:
    def __init__(self, db: Session):
        self.db = db

    def email_exists(self, email: str) -> bool:
        query = select(User.id).where(func.lower(User.email) == email).limit(1)
        return self.db.scalar(query) is not None

    def create_account(
        self, name: str, email: str, password_hash: bytes, role: Role, grade: int | None,
    ) -> AuthenticatedUser:
        user = User(name=name, email=email)
        try:
            self.db.add(user)
            self.db.flush()
            self.db.add(UserCredential(user_id=user.id, password_hash=password_hash, role=role))
            if grade is not None:
                self.db.flush()
                self.db.add(StudentProfile(user_id=user.id, grade=grade))
            account = account_from_user(user, role, grade)
            self.db.commit()
        except IntegrityError:
            self.db.rollback()
            if self.email_exists(email):
                raise UserAlreadyExistsException("Email already registered") from None
            raise
        return account

    def find_credentials(self, email: str) -> tuple[AuthenticatedUser, bytes] | None:
        row = self.db.execute(
            select(User, UserCredential, StudentProfile.grade)
            .join(UserCredential, User.id == UserCredential.user_id)
            .outerjoin(StudentProfile, StudentProfile.user_id == UserCredential.user_id)
            .where(User.email == email)
        ).one_or_none()
        if row is None:
            return None
        user, credential, grade = row
        return account_from_user(user, credential.role, grade), credential.password_hash

    def replace_session(
        self, user_id: int, token_hash: str, expires_at: int, now: int,
        previous_hash: str | None,
    ) -> None:
        self.db.execute(delete(AuthSession).where(AuthSession.expires_at <= now))
        if previous_hash:
            self.db.execute(delete(AuthSession).where(AuthSession.token_hash == previous_hash))
        self.db.add(AuthSession(token_hash=token_hash, user_id=user_id, expires_at=expires_at))
        self.db.commit()

    def find_session_user(self, token_hash: str, now: int) -> AuthenticatedUser | None:
        row = self.db.execute(
            select(User, UserCredential.role, StudentProfile.grade)
            .join(UserCredential, User.id == UserCredential.user_id)
            .join(AuthSession, AuthSession.user_id == UserCredential.user_id)
            .outerjoin(StudentProfile, StudentProfile.user_id == UserCredential.user_id)
            .where(AuthSession.token_hash == token_hash, AuthSession.expires_at > now)
        ).one_or_none()
        if row is None:
            return None
        user, role, grade = row
        return account_from_user(user, role, grade)

    def revoke_session(self, token_hash: str) -> None:
        self.db.execute(delete(AuthSession).where(AuthSession.token_hash == token_hash))
        self.db.commit()
