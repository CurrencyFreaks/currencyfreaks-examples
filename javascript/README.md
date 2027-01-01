# JavaScript

Needs Node.js 18 or later. There is nothing to install.

```bash
node open-rates.mjs
```

`open-rates.mjs` needs no API key and also runs in the browser, in a `<script type="module">` tag. For real-time rates, set `CURRENCYFREAKS_API_KEY` and run this on your server:

```bash
node live-rates.mjs
```

For typed methods instead of raw requests, use the [Node.js and TypeScript SDK](https://github.com/CurrencyFreaks/cf-typescript-sdk).

Guides: [JavaScript](https://currencyfreaks.com/blog/Building-a-Currency-Exchange-Widget-With-JS) and [Node.js](https://currencyfreaks.com/blog/Integration-of-Free-Currency-Converter-API-with-Node-JS)
