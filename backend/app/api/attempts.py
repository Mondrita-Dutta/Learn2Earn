from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.db.mongodb import db
from app.schemas.attempt import AttemptCreate
from datetime import datetime

router = APIRouter()

@router.post("/", status_code=201, response_model=dict)
async def submit_attempt(attempt: AttemptCreate):
    attempt_dict = attempt.model_dump()
    attempt_dict["createdAt"] = datetime.utcnow()
    attempt_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.db.attempts.insert_one(attempt_dict)
    
    created_attempt = await db.db.attempts.find_one({"_id": result.inserted_id})
    created_attempt["_id"] = str(created_attempt["_id"])
    
    return {"success": True, "data": created_attempt}

@router.get("/{id}", response_model=dict)
async def get_attempt_by_id(id: str):
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid Attempt ID format")
        
    attempt = await db.db.attempts.find_one({"_id": ObjectId(id)})
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")
        
    attempt["_id"] = str(attempt["_id"])
    return {"success": True, "data": attempt}
