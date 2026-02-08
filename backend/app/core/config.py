from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    PROJECT_NAME: str = "Todo API"
    BETTER_AUTH_SECRET: str = "Z9xA!3#Pq@72Lm$Ks"
    BETTER_AUTH_URL: str = "http://localhost:3000"
    DATABASE_URL: str = "postgresql://neondb_owner:npg_Xb3DeBawfA7z@ep-red-sky-ajqza1d4-pooler.c-3.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
    COHERE_API_KEY: str | None = None

settings = Settings()