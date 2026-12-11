import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './', // relative paths, so the build also works when hosted in a sub-folder
  server: { port: 5173, strictPort: false, host: true },
  build: {
    rollupOptions: {
      input: { index: resolve(__dirname, 'index.html'), screen: resolve(__dirname, 'screen.html') },
    },
  },
});
