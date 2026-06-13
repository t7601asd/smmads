import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql://smm_user:smm_password_secure_2026@localhost:5432/smm_panel_db"
    )
    JWT_SECRET: str = os.getenv("JWT_SECRET", "super_secret_jwt_key_smm_panel_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

settings = Settings()
