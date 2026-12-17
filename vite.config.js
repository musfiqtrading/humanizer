import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('rules-phrases.js')) return 'rules-phrases';
          if (id.includes('rules-words.js')) return 'rules-words';
          if (id.includes('humanizer.js')) return 'humanizer';
          return undefined;
        },
      },
    },
  },
});
