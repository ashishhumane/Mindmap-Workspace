from hashlib import pbkdf2_hmac, sha256
from secrets import compare_digest, token_bytes


def hash_password(password: str, salt: bytes | None = None) -> bytes:
    if salt is None:
        salt = token_bytes(16)
    return salt + pbkdf2_hmac("sha256", password.encode(), salt, 600_000)


def verify_password(password: str, stored_hash: bytes) -> bool:
    return compare_digest(hash_password(password, stored_hash[:16]), stored_hash)


def session_digest(token: str) -> str:
    return sha256(token.encode()).hexdigest()
