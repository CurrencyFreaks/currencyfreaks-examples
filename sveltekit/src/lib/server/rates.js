// This file runs on the server only, so your API key never reaches the browser.
// Without CURRENCYFREAKS_API_KEY it uses daily rates from the Open Rates API.
export const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'INR', 'PKR'];

let cached;
let expires = 0;

export async function getRates() {
  if (cached && Date.now() < expires) return cached;

  const apiKey = process.env.CURRENCYFREAKS_API_KEY;
  const response = apiKey
    ? await fetch(`https://api.currencyfreaks.com/v2.0/rates/latest?symbols=${CURRENCIES}`, {
        headers: { 'X-apikey': apiKey },
      })
    : await fetch('https://open-rates.currencyfreaks.com/rates?base=USD');
  const data = await response.json();
  if (!response.ok) throw new Error(`${response.status}: ${data.message}`);

  // With an API key, rates arrive as strings. The page needs numbers.
  const rates = Object.fromEntries(CURRENCIES.map((code) => [code, Number(data.rates[code])]));
  rates.USD = 1; // Open Rates leaves out the base currency
  cached = { date: data.date, rates };
  expires = Date.now() + (apiKey ? 10 : 60) * 60 * 1000;
  return cached;
}
