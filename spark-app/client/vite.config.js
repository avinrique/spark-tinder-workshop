import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite = the dev server + bundler for our React app
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
});
