from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.db.mongodb import db
from app.schemas.challenge import ChallengeGenerateRequest, ChallengeGenerateResponse, ChallengeSubmitRequest
from app.services.gemini_service import gemini_service
from datetime import datetime

router = APIRouter()

@router.post("/generate", response_model=ChallengeGenerateResponse)
async def generate_challenge(request: ChallengeGenerateRequest):
    try:
        # 1. Generate questions from AI
        ai_response = gemini_service.generate_questions(
            topic=request.topic,
            difficulty=request.difficulty,
            question_count=request.questionCount
        )
        
        if not ai_response or not getattr(ai_response, 'questions', None):
            raise HTTPException(status_code=500, detail="AI generated an empty response.")
        
        # Format questions with IDs
        formatted_questions = []
        safe_questions = []
        for i, q in enumerate(ai_response.questions):
            q_id = f"q-{i+1}"
            options = [{"id": opt.id, "text": opt.text} for opt in q.options]
            
            # Full question to store in DB (includes correct answer)
            full_q = {
                "id": q_id,
                "type": q.type,
                "question": q.question,
                "options": options,
                "category": request.topic,
                "difficulty": request.difficulty,
                "correctOptionId": q.correctOptionId,
                "explanation": q.explanation
            }
            formatted_questions.append(full_q)
            
            # Safe question to return to UI (no correct answer)
            safe_q = {
                "id": q_id,
                "type": q.type,
                "question": q.question,
                "options": options,
                "category": request.topic,
                "difficulty": request.difficulty
            }
            safe_questions.append(safe_q)
            
        # 2. Save Challenge Session to MongoDB
        session_doc = {
            "userId": "guest", # Placeholder for auth
            "topic": request.topic,
            "difficulty": request.difficulty,
            "questionCount": request.questionCount,
            "status": "IN_PROGRESS",
            "questions": formatted_questions,
            "createdAt": datetime.utcnow()
        }
        
        result = await db.db.challenges.insert_one(session_doc)
        challenge_id = str(result.inserted_id)
        
        # 3. Return safe payload to frontend
        return {
            "challengeId": challenge_id,
            "questions": safe_questions
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail="Failed to generate challenge.")

@router.post("/{challenge_id}/submit")
async def submit_challenge(challenge_id: str, request: ChallengeSubmitRequest):
    if not ObjectId.is_valid(challenge_id):
        raise HTTPException(status_code=400, detail="Invalid Challenge ID")
        
    session = await db.db.challenges.find_one({"_id": ObjectId(challenge_id)})
    if not session:
        raise HTTPException(status_code=404, detail="Challenge not found")
        
    if session.get("status") == "COMPLETED":
        raise HTTPException(status_code=400, detail="Challenge already completed")
        
    questions = session.get("questions", [])
    total_q = len(questions)
    
    correct_count = 0
    incorrect_count = 0
    skipped_count = 0
    
    question_results = []
    
    for q in questions:
        q_id = q["id"]
        selected_option = request.answers.get(q_id)
        correct_option = q["correctOptionId"]
        
        is_skipped = selected_option is None
        is_correct = selected_option == correct_option
        
        if is_skipped:
            skipped_count += 1
        elif is_correct:
            correct_count += 1
        else:
            incorrect_count += 1
            
        question_results.append({
            "question": {
                "id": q["id"],
                "type": q.get("type", "mcq"),
                "question": q["question"],
                "options": q["options"],
                "category": q["category"],
                "difficulty": q["difficulty"],
                "correctOptionId": correct_option,
                "explanation": q.get("explanation", "")
            },
            "selectedOptionId": selected_option,
            "isCorrect": is_correct,
            "isSkipped": is_skipped,
            "timeSpentMs": request.timeTakenMs // total_q if total_q > 0 else 0
        })
        
    # Stats
    score = correct_count
    accuracy = round((correct_count / total_q) * 100) if total_q > 0 else 0
    
    # Rating
    if accuracy >= 95: rating = "Outstanding"
    elif accuracy >= 80: rating = "Excellent"
    elif accuracy >= 60: rating = "Good"
    elif accuracy >= 40: rating = "Getting Started"
    else: rating = "Needs Improvement"
    
    # Mock Reward & XP logic based on Learn2Earn rules
    difficulty = session.get("difficulty", "Medium")
    max_reward = 10 if difficulty == "Easy" else 15 if difficulty == "Medium" else 20
    earned_reward = round((accuracy / 100) * max_reward, 1)
    
    earned_xp = round(accuracy * 1.5)
    
    # Update Session status
    await db.db.challenges.update_one(
        {"_id": ObjectId(challenge_id)},
        {"$set": {"status": "COMPLETED", "updatedAt": datetime.utcnow()}}
    )
    
    # Create Attempt
    attempt_doc = {
        "challengeId": challenge_id,
        "userId": session.get("userId", "guest"),
        "answers": request.answers,
        "stats": {
            "score": score,
            "total": total_q,
            "accuracy": accuracy,
            "rating": rating,
            "correct": correct_count,
            "incorrect": incorrect_count,
            "skipped": skipped_count,
            "timeTakenMs": request.timeTakenMs,
            "averageTimeMs": request.timeTakenMs // total_q if total_q > 0 else 0,
            "fastestAnswerMs": 0,
            "slowestAnswerMs": 0
        },
        "reward": {
            "entryFee": 0,
            "maxReward": max_reward,
            "earnedReward": earned_reward,
            "currency": "XLM"
        },
        "xp": {
            "previousXp": 1120,
            "earnedXp": earned_xp,
            "newXp": 1120 + earned_xp,
            "currentLevel": 7,
            "nextLevel": 8,
            "xpForNextLevel": 1500,
            "didLevelUp": False
        },
        "questions": question_results,
        "createdAt": datetime.utcnow()
    }
    
    await db.db.attempts.insert_one(attempt_doc)
    
    # We must ensure the response maps properly to QuizResult in the frontend
    # Since we can't easily implement dynamic Badges/Leaderboards on the backend yet,
    # we return them empty, or let the frontend mock them.
    attempt_doc["id"] = str(attempt_doc["_id"])
    del attempt_doc["_id"]
    attempt_doc["topicId"] = session.get("topic")
    attempt_doc["difficulty"] = session.get("difficulty")
    attempt_doc["timestamp"] = int(datetime.utcnow().timestamp() * 1000)
    
    # Add empty arrays for UI components we aren't supporting on backend yet
    attempt_doc["badges"] = []
    attempt_doc["insights"] = []
    attempt_doc["leaderboard"] = {
        "previousRank": 0,
        "newRank": 0,
        "rankChange": 0
    }
    
    return attempt_doc
