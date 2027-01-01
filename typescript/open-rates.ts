// Convert an amount with the CurrencyFreaks Open Rates API. No signup, no API key.

interface OpenRates {
  date: string;
  base: string;
  rates: Record<string, number>;
}

const response = await fetch('https://open-rates.currencyfreaks.com/rates?base=USD');
if (!response.ok) throw new Error(`Open Rates responded ${response.status}`);
const { date, rates } = (await response.json()) as OpenRates;

const amount = 100;
for (const code of ['EUR', 'GBP', 'JPY']) {
  const rate = rates[code];
  if (rate === undefined) throw new Error(`No rate for ${code}`);
  console.log(`${date}: ${amount} USD = ${(amount * rate).toFixed(2)} ${code}`);
}

export {};
