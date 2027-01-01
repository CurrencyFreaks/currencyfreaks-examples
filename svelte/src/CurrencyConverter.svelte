<script>
  import { convert, CURRENCIES, loadRates } from './rates.js';

  let amount = $state(100);
  let from = $state('USD');
  let to = $state('EUR');
  const request = loadRates();
</script>

{#await request}
  <p>Loading rates...</p>
{:then data}
  <main>
    <h1>Currency converter</h1>
    <input type="number" min="0" aria-label="Amount" bind:value={amount} />
    <select aria-label="From" bind:value={from}>
      {#each CURRENCIES as code (code)}<option>{code}</option>{/each}
    </select>
    to
    <select aria-label="To" bind:value={to}>
      {#each CURRENCIES as code (code)}<option>{code}</option>{/each}
    </select>
    <p><strong>{amount || 0} {from} = {convert(amount, from, to, data.rates)} {to}</strong></p>
    <small>Rates from {data.date}</small>
  </main>
{:catch error}
  <p role="alert">{error.message}</p>
{/await}
