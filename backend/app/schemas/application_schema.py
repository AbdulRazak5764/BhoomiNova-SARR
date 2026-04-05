from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.application_model import ApplicationStatus
from app.schemas.user_schema import UserOut
from app.schemas.land_schema import LandOut

class ApplicationBase(BaseModel):
    message: Optional[str] = None

class ApplicationCreate(ApplicationBase):
    land_id: int

class ApplicationStatusUpdate(BaseModel):
    status: ApplicationStatus

class ApplicationOut(ApplicationBase):
    id: int
    land_id: int
    farmer_id: int
    status: ApplicationStatus
    created_at: datetime
    
    land: Optional[LandOut] = None
    farmer: Optional[UserOut] = None

    class Config:
        from_attributes = True
