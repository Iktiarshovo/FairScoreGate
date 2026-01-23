import requests
import os

API_KEY = "d2d3dcd65f18436a53b6d6e1e5952885944c47d74cda5914c354ad749fde17ec"
API_URL = "https://api.fairscale.xyz/v1/score"
TEST_WALLET = "APUn...ttZ3" # Using the one from the valid screenshot or a dummy

print(f"Testing API Key: {API_KEY[:5]}...")
print(f"URL: {API_URL}")

try:
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    # Using a known valid solana address for testing if possible, 
    # but let's try the user's generic one if provided, or a random real one.
    # Let's use a real-looking dummy address to avoid 404 on format.
    # Solana addresses are base58, usually 44 chars.
    # Let's use the Foundation address or something similar if known, or just a random one.
    # Actually, the API might return 404 for unknown wallets, but that is a "Success" in terms of connection.
    wallet = "Gepz4k7s4Z9z4Z9z4Z9z4Z9z4Z9z4Z9z4Z9z4Z9z4Z9z" 
    
    response = requests.get(f"{API_URL}/{wallet}", headers=headers, timeout=10)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        print("SUCCESS: API Key is working!")
    elif response.status_code == 401:
        print("FAILURE: Unauthorized. Key might be invalid.")
    elif response.status_code == 403:
        print("FAILURE: Forbidden. Key might be invalid or restricted.")
    else:
        print("UNKNOWN: Connection made but returned error.")

except Exception as e:
    print(f"ERROR: Could not connect. {e}")
