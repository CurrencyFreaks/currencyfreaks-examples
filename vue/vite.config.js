import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // Sends /api to the nodejs-express example when you use live rates.
  server: { proxy: { '/api': 'http://localhost:3000' } },
});
