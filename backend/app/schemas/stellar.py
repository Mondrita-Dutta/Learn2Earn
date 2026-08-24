from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime

class WalletBalanceResponse(BaseModel):
    address: str
    balance: float
    currency: str = "XLM"
    network: str = "Stellar Testnet"
    isFunded: bool

class WalletConnectRequest(BaseModel):
    address: str = Field(..., description="Stellar public key (G...)")
    userId: Optional[str] = "guest"

class FundWalletRequest(BaseModel):
    address: str = Field(..., description="Stellar public key to fund via Friendbot")

class VerifyTransactionRequest(BaseModel):
    txHash: str = Field(..., description="Stellar transaction hash to verify on Testnet")
    challengeId: Optional[str] = None
    expectedAmount: Optional[float] = None
    transactionType: Optional[Literal["Reward", "Entry Fee", "Refund"]] = "Reward"
    walletAddress: Optional[str] = None

class ClaimRewardRequest(BaseModel):
    challengeId: str = Field(..., description="Challenge session / attempt ID")
    walletAddress: str = Field(..., description="Stellar recipient wallet address")

class TransactionResponse(BaseModel):
    id: str
    type: Literal["Reward", "Entry Fee", "Refund"]
    challengeName: str
    challengeId: Optional[str] = None
    amount: float
    date: str
    status: Literal["Completed", "Pending", "Failed"]
    txHash: str
    walletAddress: str
    network: str = "Stellar Testnet"
