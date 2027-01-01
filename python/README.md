# Python

Needs Python 3.10 or later.

```bash
pip install -r requirements.txt
python open_rates.py
```

`open_rates.py` needs no API key. For real-time rates, set `CURRENCYFREAKS_API_KEY` and run:

```bash
python live_rates.py
```

For typed methods instead of raw requests, use the [Python SDK](https://github.com/CurrencyFreaks/cf-python-sdk).

Guide: [Python currency converter API](https://currencyfreaks.com/blog/Python-Currency-Converter-API)
