from pydantic_settings import BaseSettings
from pydantic import Field


class Settings(BaseSettings):
    app_name: str = Field(default="ArogyaMitra")
    api_v1_prefix: str = Field(default="/api/v1")
    cors_origins: str = Field(default="http://localhost:5173,http://127.0.0.1:5173")
    secret_key: str = Field(default="CHANGE_ME")
    algorithm: str = Field(default="HS256")
    access_token_expire_minutes: int = Field(default=60 * 24)
    database_url: str = Field(default="sqlite+aiosqlite:///./arogyamitra.db")

    groq_api_key: str = Field(default="")
    groq_model: str = Field(default="llama-3.3-70b-versatile")
    groq_base_url: str = Field(default="https://api.groq.com/openai/v1")
    request_timeout_seconds: int = Field(default=30)

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
