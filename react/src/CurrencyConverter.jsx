import { useEffect, useState } from 'react';
import { convert, CURRENCIES, loadRates } from './rates.js';

function CurrencySelect({ value, onChange }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {CURRENCIES.map((code) => (
        <option key={code}>{code}</option>
      ))}
    </select>
  );
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRates().then(setData, (e) => setError(e.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading rates...</p>;

  return (
    <main>
      <h1>Currency converter</h1>
      <input type="number" min="0" aria-label="Amount" value={amount} onChange={(event) => setAmount(event.target.value)} />
      <CurrencySelect value={from} onChange={setFrom} /> to <CurrencySelect value={to} onChange={setTo} />
      <p>
        <strong>
          {amount || 0} {from} = {convert(amount, from, to, data.rates)} {to}
        </strong>
      </p>
      <small>Rates from {data.date}</small>
    </main>
  );
}
