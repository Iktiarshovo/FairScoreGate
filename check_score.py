import requests

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
API_URL = "https://api.fairscale.xyz/v1/score"
TARGET_WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8"

print(f"Checking score for: {TARGET_WALLET}")

try:
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    
    response = requests.get(f"{API_URL}/{TARGET_WALLET}", headers=headers, timeout=10)
    
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print("Response Body:")
        print(response.json())
    else:
        print(f"Error Response: {response.text}")

except Exception as e:
    print(f"Error: {e}")
