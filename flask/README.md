# Flask

A small rate dashboard with a base currency picker. Needs Python 3.10 or later.

```bash
pip install -r requirements.txt
flask run
```

Open http://localhost:5000. Without an API key, the app uses daily rates from the Open Rates API. Set `CURRENCYFREAKS_API_KEY` before you start it to get live rates. The key stays on the server.

Guide: [Build a currency dashboard with Python and Flask](https://currencyfreaks.com/blog/Building-a-Forex-Dashboard)
