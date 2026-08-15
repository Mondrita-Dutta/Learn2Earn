from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    walletAddress: str = Field(..., description="Stellar wallet address")
    username: str
    email: Optional[EmailStr] = None
    xp: int = 0
    level: int = 1
    totalXlmEarned: float = 0.0
    challengesCompleted: int = 0
    accuracy: float = 0.0

class UserCreate(UserBase):
    pass

class UserInDB(UserBase):
    id: str = Field(alias="_id")
    createdAt: datetime
    updatedAt: datetime

    class Config:
        populate_by_name = True
