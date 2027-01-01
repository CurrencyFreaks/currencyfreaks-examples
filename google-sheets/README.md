# Google Sheets

Two custom functions for Google Sheets. Go to **Extensions > Apps Script**, paste one of the files and save.

| File | Use in a cell | API key |
| --- | --- | --- |
| [open-rates.gs](./open-rates.gs) | `=A2 * DAILYRATE("USD", "EUR")` | No |
| [live-rates.gs](./live-rates.gs) | `=A2 * LIVERATE("USD", "BTC")` | Yes |

For `LIVERATE`, open **Project Settings > Script Properties** in Apps Script and add your key as `CURRENCYFREAKS_API_KEY`. It stays out of your cells and your code.

Both functions keep the rates in a cache, so a long column doesn't send one request per cell.

Guides: [Currency converter in Google Sheets](https://currencyfreaks.com/blog/Add-Real-Time-Currency-Converter-In-Google-Sheets) and [Apps Script integration](https://currencyfreaks.com/blog/Integrating-Currency-API-with-Google-Sheets)
