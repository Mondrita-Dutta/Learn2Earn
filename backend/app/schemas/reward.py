from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class RewardBase(BaseModel):
    userId: str
    amount: float
    challengeId: Optional[str] = None
    type: str = "challenge_completion"
    status: str = "pending"
    txHash: Optional[str] = None

class RewardCreate(RewardBase):
    pass

class RewardInDB(RewardBase):
    id: str = Field(alias="_id")
    createdAt: datetime
    updatedAt: datetime

    class Config:
        populate_by_name = True
