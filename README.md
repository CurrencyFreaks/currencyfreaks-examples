# CurrencyFreaks Examples

Runnable exchange rate examples for the [CurrencyFreaks API](https://currencyfreaks.com), in every language and framework our guides cover: Python, Django, Flask, JavaScript, TypeScript, Node.js, React, Vue.js, Svelte, PHP, Laravel, WordPress, Java, C#, Go, Ruby on Rails, Shopify, Excel and Google Sheets.

Two sources of rates:

- **Without an API key:** daily rates for 170 currencies from the free [Open Rates API](https://currencyfreaks.com/open-rates-api). No signup. Every example has a version that works this way.
- **With an API key:** real-time rates for 1000+ currencies, including crypto and metals, updated as often as every 60 seconds.

## Try it now

```bash
curl "https://open-rates.currencyfreaks.com/rates?base=USD"
```

## Examples

### Languages

| Folder | What it shows | Step-by-step guide |
| --- | --- | --- |
| [python](./python) | Convert currencies with `requests` | [Python guide](https://currencyfreaks.com/blog/Python-Currency-Converter-API) |
| [javascript](./javascript) | Convert currencies with `fetch`, in Node.js or the browser | [JavaScript guide](https://currencyfreaks.com/blog/Building-a-Currency-Exchange-Widget-With-JS) |
| [typescript](./typescript) | Typed requests in strict mode | [JavaScript and TypeScript guide](https://currencyfreaks.com/blog/Building-a-Currency-Exchange-Widget-With-JS) |
| [php](./php) | Convert currencies in plain PHP | [PHP and Laravel guide](https://currencyfreaks.com/blog/Laravel-Currency-API-Integration) |
| [go](./go) | Convert currencies with the standard library | [Go guide](https://currencyfreaks.com/blog/Mastering-Golang-Currency) |

### Backend frameworks

| Folder | What it shows | Step-by-step guide |
| --- | --- | --- |
| [nodejs-express](./nodejs-express) | A converter page and a cached JSON endpoint | [Node.js guide](https://currencyfreaks.com/blog/Integration-of-Free-Currency-Converter-API-with-Node-JS) |
| [django](./django) | A converter page with cached rates | [Django guide](https://currencyfreaks.com/blog/CurrencyFreaks-API-Integration-With-Django) |
| [flask](./flask) | A rate dashboard with a base currency picker | [Flask guide](https://currencyfreaks.com/blog/Building-a-Forex-Dashboard) |
| [laravel](./laravel) | A converter page with a cached service class | [PHP and Laravel guide](https://currencyfreaks.com/blog/Laravel-Currency-API-Integration) |
| [ruby-on-rails](./ruby-on-rails) | Service objects that cache the rates | [Ruby on Rails guide](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Ruby-On-Rails) |
| [java-spring-boot](./java-spring-boot) | A currency converter web app with a cache and a REST API | [Java guide](https://currencyfreaks.com/blog/Java-Currency-Converter-API) |
| [csharp-blazor](./csharp-blazor) | A live rate dashboard with trend lines and a converter | [C# guide](https://currencyfreaks.com/blog/CSharp-Currency-Converter-API) |

### Frontend frameworks

| Folder | What it shows | Step-by-step guide |
| --- | --- | --- |
| [react](./react) | A converter component with hooks | [React guide](https://currencyfreaks.com/blog/Integration-of-Free-Currency-Converter-API-with-React-JS) |
| [vue](./vue) | A converter component with the Composition API | [Vue.js guide](https://currencyfreaks.com/blog/Currency-Converter-API-Integration-With-Vue-JS) |
| [svelte](./svelte) | A converter component with runes | [Svelte guide](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Svelte-JS) |
| [sveltekit](./sveltekit) | A converter that loads rates on the server | [Svelte guide](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Svelte-JS) |

### Stores, spreadsheets and charts

| Folder | What it shows | Step-by-step guide |
| --- | --- | --- |
| [wordpress](./wordpress) | A plugin with a price shortcode | [WordPress guide](https://currencyfreaks.com/blog/WordPress-Currency-Converter) |
| [shopify](./shopify) | A product price converter for the theme editor | [Shopify guide](https://currencyfreaks.com/blog/Shopify-Currency-Converter) |
| [excel](./excel) | Load rates into a workbook with Power Query | [Excel guide](https://currencyfreaks.com/blog/Calculate-Exchange-Rate-In-Excel) |
| [google-sheets](./google-sheets) | Custom functions for exchange rates | [Google Sheets guide](https://currencyfreaks.com/blog/Add-Real-Time-Currency-Converter-In-Google-Sheets), [Apps Script guide](https://currencyfreaks.com/blog/Integrating-Currency-API-with-Google-Sheets) |
| [python-plotly](./python-plotly) | An interactive chart of two weeks of rates | [Plotly guide](https://currencyfreaks.com/blog/Visualize-Exchange-Rate-Data-Python-Plotly) |

## Complete projects

| Repository | What it does | Step-by-step guide |
| --- | --- | --- |
| [currency-exchange-bot](https://github.com/CurrencyFreaks/currency-exchange-bot) | WhatsApp bot with Node.js and Twilio | [WhatsApp bot guide](https://currencyfreaks.com/blog/Building-a-Currency-Exchange-Bot-For-Whatsapp) |
| [forex-alerts](https://github.com/CurrencyFreaks/forex-alerts) | Rate movement dashboard with Node.js and Express | [Forex alerts guide](https://currencyfreaks.com/blog/Forex-Alerts-Automation) |
| [forex-heatmap](https://github.com/CurrencyFreaks/forex-heatmap) | Currency strength heatmap with D3.js | [Heatmap guide](https://currencyfreaks.com/blog/Creating-Forex-Heatmap-With-CF-And-D3-js) |
| [forex_analysis](https://github.com/CurrencyFreaks/forex_analysis) | Historical rates to CSV and charts with Python | [Historical data guide](https://currencyfreaks.com/blog/Historical-Forex-Data-for-Scalable-Data-Science-Workflows) |
| [ip-to-currency](https://github.com/CurrencyFreaks/ip-to-currency) | Prices in the visitor's currency, found from their IP address | [Currency localization guide](https://currencyfreaks.com/blog/Dynamic-Currency-Conversion) |

## More guides with code

- AI assistants: [ChatGPT, Gemini and MCP](https://currencyfreaks.com/blog/API-For-Exchange-Rates-With-ChatGPT), [Google Gemini](https://currencyfreaks.com/blog/Global-Exchange-Rates-API-With-Gemini)
- [Multi-currency invoices](https://currencyfreaks.com/blog/Automated-Multi-Currency-Invoice-System-Using-Exchange-API)
- [Error handling](https://currencyfreaks.com/blog/CurrencyFreaks-Error-Handling) and [fewer API calls](https://currencyfreaks.com/blog/Optimize-API-Usage-With-CurrencyFreaks)
- [Move from a SOAP web service to REST](https://currencyfreaks.com/blog/Migrate-SOAP-Currency-Web-Service-To-REST) or [from Fixer](https://currencyfreaks.com/blog/Migrate-From-Fixer-API-To-CurrencyFreaks)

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

Rates are quoted against USD. Changing the base with the `base` parameter needs the Starter plan or above, so the examples that use a key divide two USD rates instead, which works on every plan. See [pricing](https://currencyfreaks.com/pricing) for what each plan includes.

## Good to know

- `api.currencyfreaks.com` returns rates as strings to keep every digit. The Open Rates API returns numbers.
- Open Rates change once a day and requests are rate limited per IP address, so cache the response.
- If you ask for an unknown symbol, the API returns status `206` and leaves it out of `rates`.

## More

- [Python SDK](https://github.com/CurrencyFreaks/cf-python-sdk) and [Node.js and TypeScript SDK](https://github.com/CurrencyFreaks/cf-typescript-sdk)
- [MCP server](https://github.com/CurrencyFreaks/currencyfreaks-mcp) and [agent skills](https://github.com/CurrencyFreaks/cf-agent-skills) for AI tools
- [OpenAPI specification](https://github.com/CurrencyFreaks/currencyfreaks-openapi)
- [API documentation](https://currencyfreaks.com/documentation)

## License

[MIT](./LICENSE)
