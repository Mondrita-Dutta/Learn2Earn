from pydantic import BaseModel, Field
from typing import List, Optional, Any
from datetime import datetime

class AttemptBase(BaseModel):
    userId: str
    challengeId: str
    answers: List[int]
    score: int
    percentage: float
    xpEarned: int = 0
    xlmReward: float = 0.0
    status: str = "completed"

class AttemptCreate(AttemptBase):
    pass

class AttemptInDB(AttemptBase):
    id: str = Field(alias="_id")
    createdAt: datetime
    updatedAt: datetime

    class Config:
        populate_by_name = True
