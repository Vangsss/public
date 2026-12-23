import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
// dev: `npm run dev` proxies the API to the studio server on 8765; build: served by engine/studio.py from dist/
const api = { target: 'http://127.0.0.1:8765', changeOrigin: true };
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  server: { proxy: { '/api': api, '/audio': api, '/looks': api, '/renders': api } },
});
