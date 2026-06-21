import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/pdfmerger/',
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          pdflib: ['pdf-lib'],
          pdfjs: ['pdfjs-dist'],
          dndkit: ['@dnd-kit/core', '@dnd-kit/sortable'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
