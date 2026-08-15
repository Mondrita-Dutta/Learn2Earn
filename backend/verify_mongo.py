import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os

load_dotenv()

async def test_connection():
    uri = os.getenv("MONGODB_URI")
    if not uri:
        print("MONGODB_URI not found in environment variables.")
        return

    try:
        print("Connecting to MongoDB Atlas via Motor...")
        client = AsyncIOMotorClient(uri)
        await client.admin.command('ping')
        print("Success! Python/Motor connected to MongoDB Atlas.")
        
        db = client.get_default_database("learn2earn")
        collections = await db.list_collection_names()
        print(f"Collections in learn2earn: {collections}")
        
    except Exception as e:
        print(f"Error connecting to MongoDB: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(test_connection())
