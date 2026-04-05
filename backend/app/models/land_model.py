from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.config.database import Base

class LandStatusEnum(str, enum.Enum):
    AVAILABLE = "AVAILABLE"
    OCCUPIED = "OCCUPIED"

class Land(Base):
    __tablename__ = "lands"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"))
    size = Column(Float, nullable=False)
    location = Column(String(255), nullable=False)
    previous_crop = Column(String(100))
    season = Column(String(50))
    price = Column(Float, nullable=False)
    fertility_score = Column(Float, nullable=True)
    images = Column(String(1024), nullable=True)
    status = Column(Enum(LandStatusEnum), default=LandStatusEnum.AVAILABLE)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="lands")
    applications = relationship("Application", back_populates="land", cascade="all, delete-orphan")
    saved_by = relationship("SavedLand", back_populates="land", cascade="all, delete-orphan")
