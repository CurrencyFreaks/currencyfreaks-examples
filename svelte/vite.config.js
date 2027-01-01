import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  // Sends /api to the nodejs-express example when you use live rates.
  server: { proxy: { '/api': 'http://localhost:3000' } },
});
