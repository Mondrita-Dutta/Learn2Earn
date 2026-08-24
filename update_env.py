import os

with open(".env", "a", encoding="utf-8") as f:
    f.write("\n# Stellar Configuration\n")
    f.write("STELLAR_NETWORK=TESTNET\n")
    # We will generate a platform key on backend startup if it's missing, 
    # but let's just write placeholders to document it.
    f.write("# STELLAR_PLATFORM_SECRET_KEY=S...\n")
    f.write("# STELLAR_PLATFORM_PUBLIC_KEY=G...\n")

with open("backend/.env", "a", encoding="utf-8") as f:
    f.write("\n# Stellar Configuration\n")
    f.write("STELLAR_NETWORK=TESTNET\n")
    f.write("# STELLAR_PLATFORM_SECRET_KEY=S...\n")
    f.write("# STELLAR_PLATFORM_PUBLIC_KEY=G...\n")

print("Updated .env files")
