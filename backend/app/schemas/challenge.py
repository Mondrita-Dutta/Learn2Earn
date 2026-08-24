from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime

class AIQuizOption(BaseModel):
    id: str
    text: str

class ChallengeQuestionSafe(BaseModel):
    id: str
    type: str = "mcq"
    question: str
    options: List[AIQuizOption]
    category: str
    difficulty: str

class ChallengeQuestionFull(ChallengeQuestionSafe):
    correctOptionId: str
    explanation: str

class ChallengeGenerateRequest(BaseModel):
    topic: str
    difficulty: str
    questionCount: int

class ChallengeGenerateResponse(BaseModel):
    challengeId: str
    questions: List[ChallengeQuestionSafe]

class ChallengeSubmitRequest(BaseModel):
    answers: Dict[str, str] = Field(description="Dictionary mapping question ID to selected option ID")
    timeTakenMs: int = Field(default=0)
