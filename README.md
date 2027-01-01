# CurrencyFreaks Examples

Runnable exchange rate examples for the [CurrencyFreaks API](https://currencyfreaks.com) in Python, JavaScript, PHP, Java, C#, Excel and Google Sheets.

Each language has two versions:

- **Without an API key:** daily rates for 170 currencies from the free [Open Rates API](https://currencyfreaks.com/open-rates-api). No signup.
- **With an API key:** real-time rates for 1000+ currencies, including crypto and metals, updated as often as every 60 seconds.

## Try it now

```bash
curl "https://open-rates.currencyfreaks.com/rates?base=USD"
```

## Examples

| Folder | What it shows | Step-by-step guide |
| --- | --- | --- |
| [python](./python) | Convert currencies with `requests` | [Python guide](https://currencyfreaks.com/blog/Python-Currency-Converter-API) |
| [javascript](./javascript) | Convert currencies with `fetch`, in Node.js or the browser | [JavaScript guide](https://currencyfreaks.com/blog/Building-a-Currency-Exchange-Widget-With-JS), [Node.js guide](https://currencyfreaks.com/blog/Integration-of-Free-Currency-Converter-API-with-Node-JS) |
| [php](./php) | Convert currencies in plain PHP | [PHP and Laravel guide](https://currencyfreaks.com/blog/Laravel-Currency-API-Integration) |
| [java-spring-boot](./java-spring-boot) | A currency converter web app with a cache and a REST API | [Java guide](https://currencyfreaks.com/blog/Java-Currency-Converter-API) |
| [csharp-blazor](./csharp-blazor) | A live rate dashboard with trend lines and a converter | [C# guide](https://currencyfreaks.com/blog/CSharp-Currency-Converter-API) |
| [excel](./excel) | Load rates into a workbook with Power Query | [Excel guide](https://currencyfreaks.com/blog/Calculate-Exchange-Rate-In-Excel) |
| [google-sheets](./google-sheets) | Custom functions for exchange rates | [Google Sheets guide](https://currencyfreaks.com/blog/Add-Real-Time-Currency-Converter-In-Google-Sheets), [Apps Script guide](https://currencyfreaks.com/blog/Integrating-Currency-API-with-Google-Sheets) |

## Use an API key

[Sign up](https://currencyfreaks.com/signup) to get your key, then set it as an environment variable:

```bash
export CURRENCYFREAKS_API_KEY="your_api_key"
```

In Windows PowerShell:

```powershell
$env:CURRENCYFREAKS_API_KEY="your_api_key"
```

The examples send the key in the `X-apikey` header, which keeps it out of URLs and server logs. The API also accepts it as the `apikey` query parameter. Keep your key on the server, and never put it in browser or mobile code.

Rates are quoted against USD. Changing the base with the `base` parameter needs the Starter plan or above, so these examples divide two USD rates instead, which works on every plan. See [pricing](https://currencyfreaks.com/pricing) for what each plan includes.

## Good to know

- `api.currencyfreaks.com` returns rates as strings to keep every digit. The Open Rates API returns numbers.
- Open Rates change once a day and requests are rate limited per IP address, so cache the response.
- If you ask for an unknown symbol, the API returns status `206` and leaves it out of `rates`.

## More

- [Python SDK](https://github.com/CurrencyFreaks/cf-python-sdk) and [Node.js and TypeScript SDK](https://github.com/CurrencyFreaks/cf-typescript-sdk)
- [OpenAPI specification](https://github.com/CurrencyFreaks/currencyfreaks-openapi)
- [API documentation](https://currencyfreaks.com/documentation)

## License

[MIT](./LICENSE)
