# SvelteKit

A converter page that loads the rates on the server and caches them. Needs Node.js 22.12 or later.

```bash
npm install
npm run dev
```

Without an API key, the app uses daily rates from the Open Rates API. Set `CURRENCYFREAKS_API_KEY` before you start it to get live rates. The key stays on the server.

Guide: [Exchange rate API integration with Svelte](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Svelte-JS)
