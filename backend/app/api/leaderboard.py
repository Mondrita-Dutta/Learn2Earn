from fastapi import APIRouter, Query
from app.db.mongodb import db

router = APIRouter()

@router.get("/", response_model=dict)
async def get_leaderboard(limit: int = Query(50, ge=1, le=100)):
    users_cursor = db.db.users.find(
        {}, 
        {"username": 1, "walletAddress": 1, "xp": 1, "level": 1, "totalXlmEarned": 1}
    ).sort("xp", -1).limit(limit)
    
    users = await users_cursor.to_list(length=limit)
    
    for user in users:
        user["_id"] = str(user["_id"])
        
    return {"success": True, "data": users}
