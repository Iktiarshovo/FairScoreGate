import requests

API_KEY = "5c1e4fda-f8b1-4b0c-81c3-c1dde416f334"
WALLET = "AH4cJ2RU2b62T21AE9UswRevYUddheCSAEQ12mmLN2J8" # User's active wallet

print("Testing Helius Balances...")
try:
    url = f"https://api.helius.xyz/v0/addresses/{WALLET}/balances?api-key={API_KEY}"
    res = requests.get(url)
    print(f"Balances Status: {res.status_code}")
    if res.status_code == 200:
        print(str(res.json())[:200]) # First 200 chars
    else:
        print(res.text)

    print("\nTesting Helius Transactions...")
    url_tx = f"https://api.helius.xyz/v0/addresses/{WALLET}/transactions?api-key={API_KEY}"
    res_tx = requests.get(url_tx)
    print(f"Transactions Status: {res_tx.status_code}")
    if res_tx.status_code == 200:
        print(str(res_tx.json())[:200])
    else:
        print(res_tx.text)
        
except Exception as e:
    print(e)
