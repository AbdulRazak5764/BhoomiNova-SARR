import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv

import pymysql

load_dotenv()

# SQLite fallback for quick setup
DB_NAME_SQLITE = "bhoominova.db"
DATABASE_URL_SQLITE = f"sqlite:///./{DB_NAME_SQLITE}"

# MySQL details
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "root")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME", "bhoominova_db")

# Construct MySQL URL
DATABASE_URL_MYSQL = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# Attempt to connect to MySQL, otherwise fallback to SQLite
try:
    # Set timeout for fast failure if MySQL is not running
    conn = pymysql.connect(host=DB_HOST, user=DB_USER, password=DB_PASSWORD, port=int(DB_PORT), connect_timeout=2)
    cursor = conn.cursor()
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME}")
    conn.commit()
    cursor.close()
    conn.close()
    DATABASE_URL = os.getenv("DATABASE_URL", DATABASE_URL_MYSQL)
    print("Connected to MySQL successfully.")
except Exception as e:
    print(f"MySQL not found or refused connection. Falling back to SQLite for local development.")
    DATABASE_URL = DATABASE_URL_SQLITE

engine = create_engine(
    DATABASE_URL, 
    pool_pre_ping=True, 
    # SQLite fix for multiple threads
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
