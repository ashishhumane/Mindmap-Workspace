from secrets import compare_digest, token_urlsafe
from time import time

from app.core.security import hash_password, session_digest, verify_password
from app.exceptions.custom_exceptions import (
    InvalidCredentialsException,
    TeacherRegistrationDeniedException,
    UserAlreadyExistsException,
)
from app.interfaces.auth_repository import AuthRepository
from app.models.auth import Role
from app.schemas.auth_schema import (
    AuthenticatedUser, Login, Registration, StudentRegistration, TeacherRegistration,
)


class AuthService:
    def __init__(
        self, repository: AuthRepository, session_ttl_seconds: int, teacher_code: str | None,
    ):
        self.repository = repository
        self.session_ttl_seconds = session_ttl_seconds
        self.teacher_code = teacher_code

    def register_student(self, data: StudentRegistration) -> AuthenticatedUser:
        return self._register(data, Role.STUDENT, grade=data.grade)

    def register_teacher(self, data: TeacherRegistration) -> AuthenticatedUser:
        supplied = data.teacher_code.get_secret_value()
        if not self.teacher_code or not compare_digest(supplied.encode(), self.teacher_code.encode()):
            raise TeacherRegistrationDeniedException("Valid teacher registration code required")
        return self._register(data, Role.TEACHER, grade=None)

    def _register(self, data: Registration, role: Role, grade: int | None) -> AuthenticatedUser:
        email = data.email.lower()
        if self.repository.email_exists(email):
            raise UserAlreadyExistsException("Email already registered")
        return self.repository.create_account(
            data.name, email, hash_password(data.password.get_secret_value()), role, grade,
        )

    def login(self, data: Login, previous_token: str | None) -> tuple[AuthenticatedUser, str]:
        credentials = self.repository.find_credentials(data.email.lower())
        stored_hash = credentials[1] if credentials else bytes(48)
        if not verify_password(data.password.get_secret_value(), stored_hash) or credentials is None:
            raise InvalidCredentialsException("Invalid email or password")

        account, _ = credentials
        now = int(time())
        token = token_urlsafe(32)
        self.repository.replace_session(
            user_id=account.id,
            token_hash=session_digest(token),
            expires_at=now + self.session_ttl_seconds,
            now=now,
            previous_hash=session_digest(previous_token) if previous_token else None,
        )
        return account, token

    def get_session_user(self, token: str | None) -> AuthenticatedUser | None:
        if token:
            return self.repository.find_session_user(session_digest(token), int(time()))
        return None

    def logout(self, token: str | None) -> None:
        if token:
            self.repository.revoke_session(session_digest(token))
