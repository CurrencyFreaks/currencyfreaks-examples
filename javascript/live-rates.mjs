// Convert amounts with the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable.
// Run this on a server only. In the browser, anyone could read your API key.

const apiKey = process.env.CURRENCYFREAKS_API_KEY;
if (!apiKey) {
  console.error('Set CURRENCYFREAKS_API_KEY first. Sign up at https://currencyfreaks.com/signup');
  process.exit(1);
}

const response = await fetch('https://api.currencyfreaks.com/v2.0/rates/latest?symbols=EUR,GBP,JPY,BTC', {
  headers: { 'X-apikey': apiKey },
});
const data = await response.json();
if (!response.ok) {
  console.error(`${response.status}: ${data.message}`);
  process.exit(1);
}

// Rates arrive as strings. For invoices and payments, use a decimal library instead of Number.
const rate = (code) => Number(data.rates[code]);

console.log(`Rates from ${data.date}`);
console.log(`100 USD = ${(100 * rate('EUR')).toFixed(2)} EUR`);
console.log(`100 USD = ${(100 * rate('BTC')).toFixed(8)} BTC`);

// Every rate is quoted against USD, so divide two of them for any other pair.
console.log(`100 EUR = ${((100 * rate('GBP')) / rate('EUR')).toFixed(2)} GBP`);
