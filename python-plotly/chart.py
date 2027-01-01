"""Chart two weeks of exchange rates with Plotly and the Open Rates API. No signup, no API key."""

from datetime import date, timedelta

import plotly.graph_objects as go
import requests

CURRENCIES = ["EUR", "GBP", "CHF"]
DAYS = 14

session = requests.Session()
days, history = [], {code: [] for code in CURRENCIES}
for offset in range(DAYS, -1, -1):
    day = (date.today() - timedelta(days=offset)).isoformat()
    response = session.get(
        "https://open-rates.currencyfreaks.com/rates", params={"base": "USD", "date": day}, timeout=10
    )
    response.raise_for_status()
    data = response.json()
    if data["date"] in days:
        continue  # no new rates on that day
    days.append(data["date"])
    for code in CURRENCIES:
        history[code].append(data["rates"][code])

figure = go.Figure()
for code, rates in history.items():
    change = [(rate / rates[0] - 1) * 100 for rate in rates]
    figure.add_trace(go.Scatter(x=days, y=change, name=code, mode="lines+markers"))
figure.update_layout(title=f"What 1 USD buys, change since {days[0]}", yaxis_ticksuffix="%")
figure.write_html("rates.html", include_plotlyjs="cdn")
print(f"Saved rates.html with {len(days)} days")
