import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('/src/data/sourcedQuestions/') || id.includes('\\src\\data\\sourcedQuestions\\')) {
            return 'sourced-bank';
          }
          if (id.includes('/src/data/questions/') || id.includes('\\src\\data\\questions\\')) {
            return 'question-bank';
          }
          if (id.includes('/src/data/theory/') || id.includes('\\src\\data\\theory\\')) {
            return 'theory-content';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    css: false,
  },
});
