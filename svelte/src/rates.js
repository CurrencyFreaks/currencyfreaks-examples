// Daily rates need no API key, so the browser can load them directly.
// For live rates, set VITE_RATES_URL to your own server. Never put an API key in front-end code.
const RATES_URL = import.meta.env.VITE_RATES_URL || 'https://open-rates.currencyfreaks.com/rates?base=USD';

export const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'INR', 'PKR'];

export async function loadRates() {
  const response = await fetch(RATES_URL);
  if (!response.ok) throw new Error(`The rates request failed with status ${response.status}`);
  const { date, rates } = await response.json();
  return { date, rates: { ...rates, USD: 1 } }; // Open Rates leaves out the base currency
}

// Every rate is quoted against USD, so divide two of them for any pair.
export function convert(amount, from, to, rates) {
  return ((Number(amount) / rates[from]) * rates[to]).toFixed(2);
}
