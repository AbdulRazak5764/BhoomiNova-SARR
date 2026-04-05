from pydantic_settings import BaseSettings
import os
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    USER: str = os.getenv("DB_USER", "root")
    PASSWORD: str = os.getenv("DB_PASSWORD", "root")
    HOST: str = os.getenv("DB_HOST", "localhost")
    PORT: str = os.getenv("DB_PORT", "3306")
    NAME: str = os.getenv("DB_NAME", "bhoominova_db")

    DATABASE_URL: str = os.getenv("DATABASE_URL", f"mysql+pymysql://{USER}:{PASSWORD}@{HOST}:{PORT}/{NAME}")

    SECRET_KEY: str = os.getenv("SECRET_KEY", "bhoominova_super_secret_key_12345")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 1440))

settings = Settings()
