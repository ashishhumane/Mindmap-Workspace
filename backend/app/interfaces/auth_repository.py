from typing import Protocol

from app.models.auth import Role
from app.schemas.auth_schema import AuthenticatedUser


class AuthRepository(Protocol):
    def email_exists(self, email: str) -> bool: ...

    def create_account(
        self, name: str, email: str, password_hash: bytes, role: Role, grade: int | None,
    ) -> AuthenticatedUser: ...

    def find_credentials(self, email: str) -> tuple[AuthenticatedUser, bytes] | None: ...

    def replace_session(
        self, user_id: int, token_hash: str, expires_at: int, now: int,
        previous_hash: str | None,
    ) -> None: ...

    def find_session_user(self, token_hash: str, now: int) -> AuthenticatedUser | None: ...

    def revoke_session(self, token_hash: str) -> None: ...
