import os
from dotenv import load_dotenv
from google import genai

# 1. Load the secret API key from our .env file
load_dotenv(dotenv_path="../.env") # Adjust path if needed, we are looking for the root .env
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("❌ ERROR: GEMINI_API_KEY not found in .env")
    exit(1)

try:
    print("⏳ Connecting to Gemini API...")
    
    # 2. Initialize the official client
    client = genai.Client(api_key=api_key)
    
    # 3. Send a tiny test prompt to the fast gemini-2.5-flash model
    response = client.models.generate_content(
        model='gemini-3.5-flash',
        contents='Say exactly "Hello from Gemini! The API connection is successful."'
    )
    
    # 4. Print the result!
    print("✅ SUCCESS!")
    print("🤖 Gemini says:", response.text)

except Exception as e:
    print("❌ ERROR: Failed to connect to Gemini.")
    print("Details:", str(e))
