# Svelte

A currency converter component. Needs Node.js 22.12 or later.

```bash
npm install
npm run dev
```

It loads daily rates straight from the Open Rates API, so it needs no API key.

## Live rates

Never put an API key in front-end code, because every visitor can read it. Keep it on a server instead: start the [nodejs-express](../nodejs-express) example with your `CURRENCYFREAKS_API_KEY`, then run this app against it:

```bash
VITE_RATES_URL=/api/rates npm run dev
```

In Windows PowerShell, run `$env:VITE_RATES_URL="/api/rates"` first, then `npm run dev`.

Guide: [Exchange rate API integration with Svelte](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Svelte-JS)
