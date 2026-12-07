from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str
    TEACHER_REGISTRATION_CODE: SecretStr | None = None
    SESSION_TTL_SECONDS: int = Field(default=28800, gt=0)
    SESSION_COOKIE_SECURE: bool = True

    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()
