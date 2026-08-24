from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.config import settings
from app.db.mongodb import connect_to_mongo, close_mongo_connection
from app.api import users, challenges, attempts, leaderboard, ai, wallet, transactions

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

app = FastAPI(
    title="Learn2Earn API",
    description="Backend API for Learn2Earn platform using FastAPI and MongoDB",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health endpoint
@app.get("/api/health")
async def health_check():
    return {"success": True, "message": "Learn2Earn FastAPI is running"}

# Include routers
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(challenges.router, prefix="/api/challenges", tags=["Challenges"])
app.include_router(attempts.router, prefix="/api/attempts", tags=["Attempts"])
app.include_router(leaderboard.router, prefix="/api/leaderboard", tags=["Leaderboard"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI Integration"])
app.include_router(wallet.router, prefix="/api/wallet", tags=["Stellar Wallet"])
app.include_router(transactions.router, prefix="/api/transactions", tags=["Stellar Transactions"])
