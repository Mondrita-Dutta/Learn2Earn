from fastapi import APIRouter, HTTPException
from datetime import datetime
from app.db.mongodb import db
from app.services.stellar_service import stellar_service
from app.schemas.stellar import WalletBalanceResponse, WalletConnectRequest, FundWalletRequest

router = APIRouter()

@router.get("/{address}/balance", response_model=WalletBalanceResponse)
async def get_wallet_balance(address: str):
    """
    Fetch live Testnet XLM balance for a Stellar address from Horizon.
    """
    if not stellar_service.validate_address(address):
        raise HTTPException(status_code=400, detail="Invalid Stellar public key format.")

    try:
        data = stellar_service.get_account_balance(address)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch balance: {str(e)}")

@router.post("/fund")
async def fund_wallet(request: FundWalletRequest):
    """
    Fund a testnet wallet using Stellar Friendbot.
    """
    if not stellar_service.validate_address(request.address):
        raise HTTPException(status_code=400, detail="Invalid Stellar public key format.")

    result = stellar_service.fund_testnet_account(request.address)
    if not result.get("success"):
        raise HTTPException(status_code=502, detail=result.get("message"))
    return result

@router.post("/connect")
async def connect_wallet(request: WalletConnectRequest):
    """
    Registers or updates the wallet address for a user in MongoDB.
    """
    if not stellar_service.validate_address(request.address):
        raise HTTPException(status_code=400, detail="Invalid Stellar public key format.")

    user_id = request.userId or "guest"

    # Update or insert into users collection
    update_data = {
        "walletAddress": request.address,
        "updatedAt": datetime.utcnow()
    }

    await db.db.users.update_one(
        {"walletAddress": request.address},
        {
            "$set": update_data,
            "$setOnInsert": {
                "username": f"StellarUser_{request.address[-4:]}",
                "xp": 0,
                "level": 1,
                "totalXlmEarned": 0.0,
                "challengesCompleted": 0,
                "createdAt": datetime.utcnow()
            }
        },
        upsert=True
    )

    return {
        "success": True,
        "message": "Wallet connected and registered successfully.",
        "walletAddress": request.address,
        "network": "Stellar Testnet"
    }
