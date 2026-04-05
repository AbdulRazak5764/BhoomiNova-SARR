from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.schemas.user_schema import UserOut

class LandBase(BaseModel):
    size: float
    location: str
    previous_crop: Optional[str] = None
    season: Optional[str] = None
    price: float
    fertility_score: Optional[float] = None
    status: Optional[str] = "AVAILABLE"
    images: Optional[str] = None

class LandUpdate(BaseModel):
    size: Optional[float] = None
    location: Optional[str] = None
    previous_crop: Optional[str] = None
    season: Optional[str] = None
    price: Optional[float] = None
    fertility_score: Optional[float] = None
    status: Optional[str] = None
    images: Optional[str] = None

class LandCreate(LandBase):
    pass

class LandOut(LandBase):
    id: int
    owner_id: int
    created_at: datetime
    owner: UserOut

    class Config:
        from_attributes = True

class SavedLandOut(BaseModel):
    id: int
    land_id: int
    farmer_id: int
    created_at: datetime
    land: LandOut

    class Config:
        from_attributes = True
