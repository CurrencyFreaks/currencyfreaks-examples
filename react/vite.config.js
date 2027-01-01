import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Sends /api to the nodejs-express example when you use live rates.
  server: { proxy: { '/api': 'http://localhost:3000' } },
});
