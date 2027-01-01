# Node.js and Express

A converter page and a JSON endpoint, `/api/rates`, that caches the rates. Needs Node.js 20 or later.

```bash
npm install
npm start
```

Open http://localhost:3000. Without an API key, the app uses daily rates from the Open Rates API. Set `CURRENCYFREAKS_API_KEY` before you start it to get live rates. The key stays on the server.

The React, Vue and Svelte examples can use this server for live rates.

Guide: [Node.js currency API with Express](https://currencyfreaks.com/blog/Integration-of-Free-Currency-Converter-API-with-Node-JS)
