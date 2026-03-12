import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // Ensures the dist folder is wiped clean before every build
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ArabicDateTime',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'arabic-datetime.js' : 'arabic-datetime.cjs')
    },
    rollupOptions: {
      // Add any external dependencies here (e.g., ['date-fns'])
      external: []
    },
    // Target modern browsers/environments for cleaner output
    target: 'es2020',
    sourcemap: true,
    minify: false
  }
});