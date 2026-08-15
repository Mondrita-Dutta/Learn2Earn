from pydantic import BaseModel, Field
from typing import List
from typing import Literal

# This matches the frontend QuizOption exactly
class AIQuizOption(BaseModel):
    id: str = Field(description="A unique letter for the option: 'a', 'b', 'c', or 'd'")
    text: str = Field(description="The text of the multiple choice option")

# This matches the frontend QuizQuestion exactly
class AIGeneratedQuestion(BaseModel):
    type: str = Field(default="mcq", description="Must always be exactly 'mcq'")
    question: str = Field(description="The actual question text")
    options: List[AIQuizOption] = Field(description="Exactly 4 multiple choice options")
    correctOptionId: str = Field(description="The id of the correct option matching one of the options (e.g., 'b')")
    explanation: str = Field(description="A short explanation of why the answer is correct")
    category: str = Field(description="The technical topic category")
    difficulty: str = Field(description="The difficulty level (Easy, Medium, or Hard)")

# This is the final object Gemini will return
class AIGeneratedQuizResponse(BaseModel):
    questions: List[AIGeneratedQuestion] = Field(description="The list of generated questions")



# Add this to the bottom of backend/app/schemas/ai.py
class AIGenerateRequest(BaseModel):
    topic: str = Field(description="The technical topic to generate questions for")
    # Literal enforces that the difficulty MUST be one of these exact three strings!
    difficulty: Literal["Easy", "Medium", "Hard"] = Field(description="The difficulty level")
    # ge=1 (greater/equal 1), le=20 (less/equal 20) ensures they can't request 1,000 questions!
    questionCount: int = Field(ge=1, le=20, description="Number of questions to generate")
