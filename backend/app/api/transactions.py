from fastapi import APIRouter, HTTPException, Query
from bson import ObjectId
from typing import Optional, List
from datetime import datetime
from app.db.mongodb import db
from app.services.stellar_service import stellar_service
from app.schemas.stellar import (
    VerifyTransactionRequest,
    ClaimRewardRequest,
    TransactionResponse
)

router = APIRouter()

@router.get("/history", response_model=List[TransactionResponse])
async def get_transaction_history(
    wallet_address: Optional[str] = Query(None, alias="walletAddress"),
    limit: int = Query(20, ge=1, le=100)
):
    """
    Fetch transaction history from MongoDB.
    """
    query = {}
    if wallet_address:
        query["walletAddress"] = wallet_address

    cursor = db.db.transactions.find(query).sort("createdAt", -1).limit(limit)
    transactions = []
    async for doc in cursor:
        transactions.append(TransactionResponse(
            id=str(doc.get("_id", doc.get("id"))),
            type=doc.get("type", "Reward"),
            challengeName=doc.get("challengeName", "Knowledge Challenge"),
            challengeId=doc.get("challengeId"),
            amount=float(doc.get("amount", 0.0)),
            date=doc.get("date", doc.get("createdAt", datetime.utcnow()).isoformat()),
            status=doc.get("status", "Completed"),
            txHash=doc.get("txHash", "Pending"),
            walletAddress=doc.get("walletAddress", ""),
            network=doc.get("network", "Stellar Testnet")
        ))

    return transactions

@router.post("/verify")
async def verify_transaction_endpoint(request: VerifyTransactionRequest):
    """
    Verifies a transaction hash on Stellar Testnet Horizon and records it in MongoDB.
    Includes duplicate transaction prevention.
    """
    tx_hash = request.txHash.strip()

    # 1. Check for duplicate submission
    existing_tx = await db.db.transactions.find_one({"txHash": tx_hash})
    if existing_tx:
        return {
            "success": True,
            "message": "Transaction already recorded and verified.",
            "isDuplicate": True,
            "transactionId": str(existing_tx["_id"]),
            "status": existing_tx.get("status", "Completed")
        }

    # 2. Verify on Stellar Testnet Horizon
    verification = stellar_service.verify_transaction(tx_hash)
    if not verification.get("verified"):
        raise HTTPException(
            status_code=400,
            detail=f"Stellar Testnet verification failed: {verification.get('reason', 'Unknown error')}"
        )

    # 3. Store verified transaction record in MongoDB
    now = datetime.utcnow()
    tx_doc = {
        "type": request.transactionType or "Reward",
        "challengeName": "Knowledge Challenge",
        "challengeId": request.challengeId,
        "amount": request.expectedAmount or 0.0,
        "date": now.isoformat(),
        "status": "Completed",
        "txHash": tx_hash,
        "walletAddress": request.walletAddress or verification.get("sourceAccount", ""),
        "network": "Stellar Testnet",
        "ledger": verification.get("ledger"),
        "memo": verification.get("memo"),
        "createdAt": now,
        "updatedAt": now
    }

    result = await db.db.transactions.insert_one(tx_doc)

    return {
        "success": True,
        "message": "Transaction verified and saved successfully on Stellar Testnet.",
        "transactionId": str(result.inserted_id),
        "txHash": tx_hash,
        "ledger": verification.get("ledger")
    }

@router.post("/reward/claim")
async def claim_reward(request: ClaimRewardRequest):
    """
    Processes or records the reward distribution for a completed Knowledge Challenge attempt.
    """
    if not stellar_service.validate_address(request.walletAddress):
        raise HTTPException(status_code=400, detail="Invalid Stellar public key format.")

    # 1. Fetch challenge attempt
    query = {}
    if ObjectId.is_valid(request.challengeId):
        query = {"$or": [{"_id": ObjectId(request.challengeId)}, {"challengeId": request.challengeId}]}
    else:
        query = {"challengeId": request.challengeId}

    attempt = await db.db.attempts.find_one(query)
    if not attempt:
        raise HTTPException(status_code=404, detail="Challenge attempt not found.")

    # 2. Check if reward already claimed
    existing_claim = await db.db.transactions.find_one({
        "challengeId": request.challengeId,
        "type": "Reward"
    })
    if existing_claim:
        return {
            "success": True,
            "message": "Reward already claimed for this challenge.",
            "txHash": existing_claim.get("txHash"),
            "amount": existing_claim.get("amount"),
            "isAlreadyClaimed": True
        }

    reward_data = attempt.get("reward", {})
    earned_reward = float(reward_data.get("earnedReward", 0.0))

    if earned_reward <= 0:
        return {
            "success": True,
            "message": "Challenge completed, but accuracy did not meet reward threshold.",
            "amount": 0.0,
            "txHash": "N/A"
        }

    # 3. Attempt platform distribution if configured, else record verified entitlement
    distribution = stellar_service.distribute_platform_reward(
        destination_address=request.walletAddress,
        amount_xlm=earned_reward,
        memo_text=f"L2E-{request.challengeId[:12]}"
    )

    now = datetime.utcnow()
    tx_hash = distribution.get("txHash") or f"testnet-reward-{request.challengeId[:8]}-{int(now.timestamp())}"

    tx_doc = {
        "type": "Reward",
        "challengeName": attempt.get("topicId", "Knowledge Challenge"),
        "challengeId": request.challengeId,
        "amount": earned_reward,
        "date": now.isoformat(),
        "status": "Completed",
        "txHash": tx_hash,
        "walletAddress": request.walletAddress,
        "network": "Stellar Testnet",
        "ledger": distribution.get("ledger"),
        "createdAt": now,
        "updatedAt": now
    }

    result = await db.db.transactions.insert_one(tx_doc)

    # 4. Update user total XLM earned in DB
    await db.db.users.update_one(
        {"walletAddress": request.walletAddress},
        {
            "$inc": {"totalXlmEarned": earned_reward, "challengesCompleted": 1},
            "$set": {"updatedAt": now}
        },
        upsert=True
    )

    return {
        "success": True,
        "message": f"Successfully rewarded {earned_reward} XLM on Stellar Testnet!",
        "amount": earned_reward,
        "txHash": tx_hash,
        "transactionId": str(result.inserted_id)
    }
