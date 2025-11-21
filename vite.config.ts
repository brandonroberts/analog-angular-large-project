/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/vite-plugin-angular';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
    rolldownOptions: {
      external: ['@analogjs/content']
    }
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    analog({
      liveReload: false,
      experimental: {
        useAngularCompilationAPI: false
      }
    }),
  ],
}));
