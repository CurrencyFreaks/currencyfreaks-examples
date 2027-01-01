"""Convert amounts with the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable."""

import os
import sys
from decimal import Decimal

import requests

api_key = os.environ.get("CURRENCYFREAKS_API_KEY")
if not api_key:
    sys.exit("Set CURRENCYFREAKS_API_KEY first. Sign up at https://currencyfreaks.com/signup")

response = requests.get(
    "https://api.currencyfreaks.com/v2.0/rates/latest",
    params={"symbols": "EUR,GBP,JPY,BTC"},
    headers={"X-apikey": api_key},
    timeout=10,
)
if not response.ok:
    sys.exit(f"{response.status_code}: {response.json()['message']}")
data = response.json()

# Rates arrive as strings. Decimal keeps every digit, a float does not.
rates = {code: Decimal(rate) for code, rate in data["rates"].items()}

print(f"Rates from {data['date']}")
print(f"100 USD = {100 * rates['EUR']:.2f} EUR")
print(f"100 USD = {100 * rates['BTC']:.8f} BTC")

# Every rate is quoted against USD, so divide two of them for any other pair.
print(f"100 EUR = {100 * rates['GBP'] / rates['EUR']:.2f} GBP")
