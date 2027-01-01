<script>
  let { data } = $props();

  let amount = $state(100);
  let from = $state('USD');
  let to = $state('EUR');

  // Every rate is quoted against USD, so divide two of them for any pair.
  let result = $derived(((Number(amount) / data.rates[from]) * data.rates[to]).toFixed(2));
</script>

<svelte:head><title>Currency converter</title></svelte:head>

<h1>Currency converter</h1>
<input type="number" min="0" aria-label="Amount" bind:value={amount} />
<select aria-label="From" bind:value={from}>
  {#each data.currencies as code (code)}<option>{code}</option>{/each}
</select>
to
<select aria-label="To" bind:value={to}>
  {#each data.currencies as code (code)}<option>{code}</option>{/each}
</select>
<p><strong>{amount || 0} {from} = {result} {to}</strong></p>
<small>Rates from {data.date}</small>
