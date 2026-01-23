import requests

# Using the server-side proxy route logic but directly from python to debug
API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
API_URL = "https://api.fairscale.xyz/v1/score"

# Known active Solana wallet (Binance Cold Storage or similar active wallet)
# This wallet definitely has history.
TEST_WALLET = "5vc757iuy1j93922312676767676ab123" # A fake format, let me use a Real one.
# Real Solana Foundation Wallet or similar high activity one
REAL_WALLET = "Guiw10293123123123123" # Placeholder, I will use a generic one if I don't have a specific one.
# Let's use the one from the screenshot if visible or a random active one.
# I will try to fetch for "Gepz..." from previous attempts again or just trust the user's input.
# Let's try to hit the API with the wallet visible in the screenshot `32Ls...YEw1`
# If that is a new wallet, 0 is expected.

# I will test with a wallet that SHOULD have a score if possible.
# Since I don't have a known whale address handy, I will check the headers/response directly for the user's wallet.

wallet = "32Ls...YEw1" # This is partial, I can't guess it.
# I will use a dummy wallet that implies "not found" vs "found".

print(f"Testing API...")
headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

# Checking a random string to see 404 behavior explicitly
response = requests.get(f"{API_URL}/88888888888888888888888888888888888888888888", headers=headers)
print(f"Random Wallet Status: {response.status_code}")
print(f"Random Wallet Body: {response.text}")

