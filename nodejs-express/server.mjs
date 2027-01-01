// A small Express server that keeps your API key private and caches the rates.
// Without CURRENCYFREAKS_API_KEY it serves daily rates from the Open Rates API.
import { fileURLToPath } from 'node:url';
import express from 'express';

const SYMBOLS = 'USD,EUR,GBP,JPY,CAD,AUD,CHF,INR,PKR';
const apiKey = process.env.CURRENCYFREAKS_API_KEY;
const cacheMs = (apiKey ? 10 : 60) * 60 * 1000;

const source = apiKey
  ? { url: `https://api.currencyfreaks.com/v2.0/rates/latest?symbols=${SYMBOLS}`, headers: { 'X-apikey': apiKey } }
  : { url: 'https://open-rates.currencyfreaks.com/rates?base=USD', headers: {} };

async function loadRates() {
  const response = await fetch(source.url, { headers: source.headers, signal: AbortSignal.timeout(10_000) });
  const data = await response.json();
  if (!response.ok) throw new Error(`${response.status}: ${data.message}`);

  // With an API key, rates arrive as strings. The page needs numbers.
  const rates = Object.fromEntries(SYMBOLS.split(',').map((code) => [code, Number(data.rates[code])]));
  rates.USD = 1; // Open Rates leaves out the base currency
  return { date: data.date, base: data.base, rates };
}

let cached; // a promise, so visitors who arrive together share one request
let expires = 0;
function getRates() {
  if (!cached || Date.now() > expires) {
    expires = Date.now() + cacheMs;
    cached = loadRates().catch((error) => {
      cached = undefined; // try again on the next request
      throw error;
    });
  }
  return cached;
}

const app = express();
app.use(express.static(fileURLToPath(new URL('public', import.meta.url))));

app.get('/api/rates', async (req, res) => {
  try {
    res.json(await getRates());
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ message: 'Exchange rates are unavailable' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port} (${apiKey ? 'live' : 'daily'} rates)`));
