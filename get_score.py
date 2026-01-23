import requests

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8"

url = f"https://api.fairscale.xyz/fairScore?wallet={WALLET}"
print(f"Wallet: {WALLET[:8]}...{WALLET[-4:]}")

response = requests.get(url, headers={'fairkey': API_KEY}, timeout=15)
print(f"Status: {response.status_code}")

if response.status_code == 200:
    data = response.json()
    print(f"\n======= Your FairScore =======")
    print(f"Score: {data.get('fairScore', data)}")
else:
    print(response.text[:300])
