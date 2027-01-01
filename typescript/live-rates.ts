// Convert amounts with the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable.
// Run this on a server only. In the browser, anyone could read your API key.

interface LatestRates {
  date: string;
  base: string;
  rates: Record<string, string>; // strings, so no digit gets lost
}

interface ApiError {
  status: number;
  message: string;
}

const apiKey = process.env.CURRENCYFREAKS_API_KEY;
if (!apiKey) throw new Error('Set CURRENCYFREAKS_API_KEY first. Sign up at https://currencyfreaks.com/signup');

const response = await fetch('https://api.currencyfreaks.com/v2.0/rates/latest?symbols=EUR,GBP,JPY,BTC', {
  headers: { 'X-apikey': apiKey },
});
if (!response.ok) {
  const error = (await response.json()) as ApiError;
  throw new Error(`${error.status}: ${error.message}`);
}
const data = (await response.json()) as LatestRates;

function rate(code: string): number {
  const value = data.rates[code];
  if (value === undefined) throw new Error(`No rate for ${code}`);
  return Number(value);
}

console.log(`Rates from ${data.date}`);
console.log(`100 USD = ${(100 * rate('EUR')).toFixed(2)} EUR`);
console.log(`100 USD = ${(100 * rate('BTC')).toFixed(8)} BTC`);

// Every rate is quoted against USD, so divide two of them for any other pair.
console.log(`100 EUR = ${((100 * rate('GBP')) / rate('EUR')).toFixed(2)} GBP`);

export {};
