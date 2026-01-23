import requests

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
API_URL = "https://api.fairscale.xyz/v1/score"
WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8"

print(f"Checking FairScore for: {WALLET[:8]}...{WALLET[-4:]}")

try:
    response = requests.get(
        f"{API_URL}?wallet={WALLET}",
        headers={
            'fairkey': API_KEY,
            'Content-Type': 'application/json'
        },
        timeout=10
    )
    
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"\n=== FairScore Result ===")
        print(f"FairScore: {data.get('fairScore', 'N/A')}")
        print(f"Wallet Score: {data.get('walletScore', 'N/A')}")
        print(f"Social Score: {data.get('socialScore', 'N/A')}")
        print(f"Tier: {data.get('tier', 'N/A')}")
    else:
        print(f"Error: {response.text[:300]}")

except Exception as e:
    print(f"Error: {e}")
