import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import api from './server/plugin.js';

// The '' prefix loads secret keys for the server only; the browser still sees only VITE_ ones.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), api(loadEnv(mode, process.cwd(), ''))],
}));
