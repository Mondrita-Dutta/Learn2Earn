import os
from google import genai
from google.genai import types
from fastapi import HTTPException

# Import the Pydantic schema we just created!
from app.schemas.ai import AIGeneratedQuizResponse

GEMINI_MODEL = "gemini-3.5-flash"

class GeminiService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY environment variable is not set!")
        
        self.client = genai.Client(api_key=api_key)

    def test_connection(self):
        """A simple method to ensure the service is working"""
        try:
            response = self.client.models.generate_content(
                model=GEMINI_MODEL,
                contents="Say 'OK'"
            )
            return response.text
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Gemini API Error: {str(e)}")

    def generate_questions(self, topic: str, difficulty: str, question_count: int) -> AIGeneratedQuizResponse:
        """Generates structured educational questions using Gemini"""
        
        # 1. The strict rules Gemini must follow globally
        system_instruction = """
        You are an expert technical educational instructor. 
        Your task is to generate high-quality, technically accurate multiple-choice questions for software engineers.
        Strict Rules:
        - Generate exactly the requested number of questions.
        - Stay strictly within the requested technical topic.
        - Ensure questions accurately reflect the requested difficulty level.
        - Provide exactly 4 options per question.
        - Provide exactly one correct answer.
        - The explanation must be highly technical, clear, and explain why the answer is correct.
        - Avoid duplicate or ambiguous questions.
        """
        
        # 2. The dynamic prompt based on user input
        prompt = f"Generate {question_count} questions about {topic} at a {difficulty} difficulty level."

        try:
            # 3. Call the API using structured output configuration
            response = self.client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                    response_schema=AIGeneratedQuizResponse, # Forces Gemini to use our Pydantic schema!
                    temperature=0.7, # A good balance between creativity and strict accuracy
                ),
            )
            
            # The SDK automatically parses the JSON into our AIGeneratedQuizResponse object!
            return response.parsed
            
        except Exception as e:
            # Clean error handling that doesn't expose internal stack traces
            print(f"Gemini Generation Error: {str(e)}")
            raise HTTPException(status_code=503, detail="Failed to generate AI questions. Please try again.")

gemini_service = GeminiService()
