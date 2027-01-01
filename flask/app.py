"""A small exchange rate dashboard in Flask.

Without CURRENCYFREAKS_API_KEY it uses daily rates from the Open Rates API.
"""

import os
import time

import requests
from flask import Flask, render_template, request

CURRENCIES = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "INR", "PKR"]
API_KEY = os.environ.get("CURRENCYFREAKS_API_KEY")
CACHE_SECONDS = 10 * 60 if API_KEY else 60 * 60

app = Flask(__name__)
cache = {"expires": 0, "data": None}


def load_rates():
    if API_KEY:
        response = requests.get(
            "https://api.currencyfreaks.com/v2.0/rates/latest",
            params={"symbols": ",".join(CURRENCIES)},
            headers={"X-apikey": API_KEY},
            timeout=10,
        )
    else:
        response = requests.get("https://open-rates.currencyfreaks.com/rates", params={"base": "USD"}, timeout=10)
    response.raise_for_status()
    data = response.json()
    rates = {code: float(data["rates"][code]) for code in CURRENCIES if code != "USD"}
    return {"date": data["date"], "rates": {"USD": 1.0, **rates}}


def get_rates():
    if time.time() > cache["expires"]:
        cache["data"] = load_rates()
        cache["expires"] = time.time() + CACHE_SECONDS
    return cache["data"]


@app.get("/")
def dashboard():
    base = request.args.get("base", "USD")
    if base not in CURRENCIES:
        base = "USD"
    try:
        data = get_rates()
    except requests.RequestException:
        app.logger.exception("Could not load the exchange rates")
        return render_template("dashboard.html", error="Exchange rates are unavailable right now."), 503

    # Every rate is quoted against USD, so divide two of them for any other base.
    table = {code: rate / data["rates"][base] for code, rate in data["rates"].items() if code != base}
    return render_template("dashboard.html", base=base, currencies=CURRENCIES, table=table, date=data["date"])
