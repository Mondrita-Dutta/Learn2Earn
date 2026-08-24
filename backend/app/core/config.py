from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    MONGODB_URI: str
    GEMINI_API_KEY: str 
    PORT: int = 5000
    
    # Stellar Testnet Configuration
    STELLAR_NETWORK: str = "TESTNET"
    STELLAR_HORIZON_URL: str = "https://horizon-testnet.stellar.org"
    STELLAR_NETWORK_PASSPHRASE: str = "Test SDF Network ; September 2015"
    PLATFORM_DISTRIBUTOR_SECRET: str | None = None
    
    # In production, specify the exact origins, e.g., ["http://localhost:5173", "https://yourdomain.com"]
    BACKEND_CORS_ORIGINS: list[str] = ["*"]

    model_config = SettingsConfigDict(
        env_file="../.env",
        env_ignore_empty=True,
        extra="ignore"
    )

settings = Settings()
