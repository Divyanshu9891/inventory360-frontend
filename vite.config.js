import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
export default defineConfig(({ mode }) => {
  const target = loadEnv(mode, process.cwd(), '').BACKEND_URL || 'http://localhost:3000';
  return { plugins: [react(), tailwind()], server: { proxy: { '/api': target, '/config': target } } };
});
