import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ('./') works for both org homepages (user.github.io) and
// repository sites (user.github.io/repo) because routing is hash-based.
// Override with VITE_BASE=/my-repo/ if you prefer absolute paths.
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
});
