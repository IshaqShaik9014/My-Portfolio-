import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '_site/assets',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: './src/scripts/main.jsx'
      },
      output: {
        entryFileNames: '[name].bundle.js',
        chunkFileNames: '[name].bundle.js',
        assetFileNames: '[name].[ext]'
      }
    }
  }
});
