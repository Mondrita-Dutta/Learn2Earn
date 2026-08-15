from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.db.mongodb import db

router = APIRouter()

@router.get("/", response_model=dict)
async def get_challenges():
    challenges_cursor = db.db.challenges.find({"status": "active"}, {"questions": 0})
    challenges = await challenges_cursor.to_list(length=100)
    
    # Convert ObjectIds to strings
    for challenge in challenges:
        challenge["_id"] = str(challenge["_id"])
        
    return {"success": True, "data": challenges}

@router.get("/{id}", response_model=dict)
async def get_challenge_by_id(id: str):
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid Challenge ID format")
        
    challenge = await db.db.challenges.find_one({"_id": ObjectId(id)})
    if not challenge:
        raise HTTPException(status_code=404, detail="Challenge not found")
        
    challenge["_id"] = str(challenge["_id"])
    return {"success": True, "data": challenge}
