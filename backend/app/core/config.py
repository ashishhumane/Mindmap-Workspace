from pydantic import Field, SecretStr
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DOCUMENT_UPLOAD_DIR: Path = Path("uploads")
    DATABASE_URL: str
    TEACHER_REGISTRATION_CODE: SecretStr | None = None
    SESSION_TTL_SECONDS: int = Field(default=28800, gt=0)
    SESSION_COOKIE_SECURE: bool = True
    OLLAMA_BASE_URL: str = "http://127.0.0.1:11434"
    OLLAMA_MODEL: str = "qwen3:4b"
    OLLAMA_TIMEOUT_SECONDS: float = Field(default=120, gt=0)

    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()
