from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Question(BaseModel):
    question: str
    options: List[str]
    correctAnswer: int
    explanation: Optional[str] = None

class ChallengeBase(BaseModel):
    title: str
    description: str
    category: str
    entryFee: float = 0.0
    rewardAmount: float = 0.0
    timeLimit: int = 0
    status: str = "active"
    questions: List[Question]

class ChallengeCreate(ChallengeBase):
    pass

class ChallengeInDB(ChallengeBase):
    id: str = Field(alias="_id")
    createdAt: datetime
    updatedAt: datetime

    class Config:
        populate_by_name = True
