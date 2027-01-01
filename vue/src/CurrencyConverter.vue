<script setup>
import { computed, onMounted, ref } from 'vue';
import { convert, CURRENCIES, loadRates } from './rates.js';

const amount = ref(100);
const from = ref('USD');
const to = ref('EUR');
const data = ref(null);
const error = ref('');

const result = computed(() => convert(amount.value, from.value, to.value, data.value.rates));

onMounted(async () => {
  try {
    data.value = await loadRates();
  } catch (e) {
    error.value = e.message;
  }
});
</script>

<template>
  <p v-if="error" role="alert">{{ error }}</p>
  <p v-else-if="!data">Loading rates...</p>
  <main v-else>
    <h1>Currency converter</h1>
    <input v-model="amount" type="number" min="0" aria-label="Amount" />
    <select v-model="from" aria-label="From">
      <option v-for="code in CURRENCIES" :key="code">{{ code }}</option>
    </select>
    to
    <select v-model="to" aria-label="To">
      <option v-for="code in CURRENCIES" :key="code">{{ code }}</option>
    </select>
    <p>
      <strong>{{ amount || 0 }} {{ from }} = {{ result }} {{ to }}</strong>
    </p>
    <small>Rates from {{ data.date }}</small>
  </main>
</template>
