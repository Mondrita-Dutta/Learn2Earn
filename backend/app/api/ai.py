from fastapi import APIRouter, HTTPException
from app.schemas.ai import AIGenerateRequest, AIGeneratedQuizResponse
from app.services.gemini_service import gemini_service

router = APIRouter()

@router.post("/generate-questions", response_model=AIGeneratedQuizResponse)
async def generate_ai_questions(request: AIGenerateRequest):
    """
    Endpoint to generate AI questions.
    Input validation (Step 14) is automatically handled by FastAPI and Pydantic (AIGenerateRequest).
    """
    try:
        # 1. Call our Gemini Service
        ai_response = gemini_service.generate_questions(
            topic=request.topic,
            difficulty=request.difficulty,
            question_count=request.questionCount
        )
        
        # 2. Output Validation (Step 15): Ensure Gemini actually gave us questions
        if not ai_response or not getattr(ai_response, 'questions', None):
            raise HTTPException(status_code=500, detail="AI generated an empty response.")
            
        if len(ai_response.questions) != request.questionCount:
            print(f"Warning: Requested {request.questionCount} questions, got {len(ai_response.questions)}")
            
        # 3. Return the fully structured, validated response to the frontend!
        return ai_response

    # 4. Error Handling (Step 16)
    except HTTPException:
        # If it's already an HTTPException (like the ones we raised in the service), pass it through
        raise
    except Exception as e:
        # If it's an unexpected crash, return a clean error without exposing secrets
        print(f"Unexpected AI Route Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to generate challenge. Please try again.")

