from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from app.models.user_model import RoleEnum

class UserBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=20)
    email: EmailStr
    role: RoleEnum
    location: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserOut(UserBase):
    id: int
    profile_photo: Optional[str] = None

    class Config:
        from_attributes = True
