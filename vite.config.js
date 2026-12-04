import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run build:preview` builds in "hash" mode: hash URLs (/#/shop) and relative paths,
// so the dist folder works on any static host or opened from a sub-folder.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'hash' ? './' : '/',
  build: {
    rolldownOptions: {
      output: {
        // Big libraries go in their own files so no single file is over 500 kB
        codeSplitting: {
          groups: [
            { name: 'firestore', test: /node_modules[\\/]@?firebase[\\/]firestore/, priority: 2 },
            { name: 'firebase', test: /node_modules[\\/]@?firebase[\\/]/, priority: 1 },
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
}));
