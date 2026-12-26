import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Caminho relativo: o mesmo build funciona na raiz e no GitHub Pages.
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom', globals: true },
});
