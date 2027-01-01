import { error } from '@sveltejs/kit';
import { CURRENCIES, getRates } from '../lib/server/rates.js';

export async function load() {
  try {
    return { currencies: CURRENCIES, ...(await getRates()) };
  } catch (e) {
    console.error(e);
    error(503, 'Exchange rates are unavailable');
  }
}
