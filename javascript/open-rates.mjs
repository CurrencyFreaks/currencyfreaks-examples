// Convert an amount with the CurrencyFreaks Open Rates API. No signup, no API key.
// Runs in Node.js 18 or later, and in a <script type="module"> tag in the browser.

const response = await fetch('https://open-rates.currencyfreaks.com/rates?base=USD');
if (!response.ok) throw new Error(`Open Rates responded ${response.status}`);
const { date, rates } = await response.json();

const amount = 100;
for (const code of ['EUR', 'GBP', 'JPY']) {
  console.log(`${date}: ${amount} USD = ${(amount * rates[code]).toFixed(2)} ${code}`);
}
