import requests
import json

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
API_URL = "https://api.fairscale.xyz/v1/score"
TARGET_WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8"

try:
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    
    response = requests.get(f"{API_URL}/{TARGET_WALLET}", headers=headers, timeout=10)
    
    print(f"STATUS:{response.status_code}")
    print(f"RAW:{response.text[:200]}") # Print first 200 chars only to avoid weird terminal truncation

except Exception as e:
    print(f"Error: {e}")
