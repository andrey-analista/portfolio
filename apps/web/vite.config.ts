import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import { resolve } from 'path';

export default defineConfig({
  plugins: [solid()],
  resolve: {
    alias: {
      '~': resolve(__dirname, 'src'),
      '@portfolio/ui': resolve(__dirname, '../../packages/ui/src'),
      '@portfolio/utils': resolve(__dirname, '../../packages/utils/src'),
      '@portfolio/types': resolve(__dirname, '../../packages/types/src'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    target: 'esnext',
  },
});