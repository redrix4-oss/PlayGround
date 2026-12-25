import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // three.js alone is ~520 kB minified; this single-page game ships it as one
    // vendor chunk, so raise the notification threshold above that size.
    chunkSizeWarningLimit: 800,
  },
});
