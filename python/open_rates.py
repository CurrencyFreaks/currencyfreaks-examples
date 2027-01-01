"""Convert an amount with the CurrencyFreaks Open Rates API. No signup, no API key."""

import requests

response = requests.get(
    "https://open-rates.currencyfreaks.com/rates",
    params={"base": "USD"},
    timeout=10,
)
response.raise_for_status()
data = response.json()

amount = 100
for code in ("EUR", "GBP", "JPY"):
    print(f"{data['date']}: {amount} USD = {amount * data['rates'][code]:.2f} {code}")
