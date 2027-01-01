"""Loads exchange rates and keeps them in Django's cache.

Without CURRENCYFREAKS_API_KEY it uses daily rates from the Open Rates API.
"""

from decimal import Decimal

import requests
from django.conf import settings
from django.core.cache import cache

CURRENCIES = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "INR", "PKR"]


def get_rates():
    data = cache.get("rates")
    if data is None:
        data = load_rates()
        cache.set("rates", data, 10 * 60 if settings.CURRENCYFREAKS_API_KEY else 60 * 60)
    return data


def load_rates():
    if settings.CURRENCYFREAKS_API_KEY:
        response = requests.get(
            "https://api.currencyfreaks.com/v2.0/rates/latest",
            params={"symbols": ",".join(CURRENCIES)},
            headers={"X-apikey": settings.CURRENCYFREAKS_API_KEY},
            timeout=10,
        )
    else:
        response = requests.get("https://open-rates.currencyfreaks.com/rates", params={"base": "USD"}, timeout=10)
    response.raise_for_status()
    data = response.json()

    rates = {code: Decimal(str(data["rates"][code])) for code in CURRENCIES if code != "USD"}
    return {"date": data["date"], "rates": {"USD": Decimal(1), **rates}}


def convert(amount, source, target, rates):
    """Every rate is quoted against USD, so divide two of them for any pair."""
    return amount / rates[source] * rates[target]
