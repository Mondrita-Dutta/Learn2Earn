from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from app.db.mongodb import db
from app.schemas.user import UserInDB

router = APIRouter()

@router.get("/{id}/stats", response_model=dict)
async def get_user_stats(id: str):
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid User ID format")
        
    user = await db.db.users.find_one({"_id": ObjectId(id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    user["_id"] = str(user["_id"])
    return {"success": True, "data": user}

@router.get("/{id}", response_model=dict)
async def get_user(id: str):
    return await get_user_stats(id)
