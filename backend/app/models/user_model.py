from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import relationship
import enum
from app.config.database import Base

class RoleEnum(str, enum.Enum):
    FARMER = "FARMER"
    LANDOWNER = "LANDOWNER"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    phone = Column(String(20), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(Enum(RoleEnum), nullable=False)
    location = Column(String(255))
    profile_photo = Column(String(255), nullable=True)

    lands = relationship("Land", back_populates="owner", cascade="all, delete-orphan")
    applications = relationship("Application", back_populates="farmer", cascade="all, delete-orphan")
    saved_lands = relationship("SavedLand", back_populates="farmer", cascade="all, delete-orphan")
