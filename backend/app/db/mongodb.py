from motor.motor_asyncio import AsyncIOMotorClient
import logging
import urllib.parse
from app.core.config import settings

logger = logging.getLogger(__name__)

class Database:
    client: AsyncIOMotorClient = None
    db = None

db = Database()

async def connect_to_mongo():
    try:
        logger.info("Connecting to MongoDB Atlas...")
        # Motor setup
        db.client = AsyncIOMotorClient(settings.MONGODB_URI)
        
        # Get database name from URI or default to learn2earn
        parsed_uri = urllib.parse.urlparse(settings.MONGODB_URI)
        db_name = parsed_uri.path.lstrip("/") or "learn2earn"
        
        db.db = db.client[db_name]
        
        # Verify connection
        await db.client.admin.command('ping')
        logger.info(f"Successfully connected to MongoDB Atlas! Database: {db_name}")
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {e}")
        raise e

async def close_mongo_connection():
    logger.info("Closing MongoDB connection...")
    if db.client:
        db.client.close()
        logger.info("MongoDB connection closed.")
