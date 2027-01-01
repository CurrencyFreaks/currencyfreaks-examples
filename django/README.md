# Django

A converter page and a JSON endpoint, `/rates/`, with the rates kept in Django's cache. Needs Python 3.10 or later.

```bash
pip install -r requirements.txt
python manage.py runserver
```

Open http://localhost:8000. Without an API key, the app uses daily rates from the Open Rates API. Set `CURRENCYFREAKS_API_KEY` before you start it to get live rates. The key stays on the server.

Guide: [Django currency API integration](https://currencyfreaks.com/blog/CurrencyFreaks-API-Integration-With-Django)
