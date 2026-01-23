import requests
import json

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8"

# Try different endpoint formats
endpoints = [
    f"https://api.fairscale.xyz/v1/score?wallet={WALLET}",
    f"https://api.fairscale.xyz/score?wallet={WALLET}",
    f"https://api.fairscale.xyz/fairScore?wallet={WALLET}",
]

for url in endpoints:
    print(f"\nTrying: {url[:50]}...")
    try:
        response = requests.get(url, headers={'fairkey': API_KEY}, timeout=10)
        print(f"Status: {response.status_code}")
        if response.status_code == 200:
            print(f"SUCCESS! Data: {response.text[:200]}")
            break
        else:
            print(f"Error: {response.text[:100]}")
    except Exception as e:
        print(f"Exception: {e}")
