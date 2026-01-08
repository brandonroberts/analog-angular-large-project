/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/vite-plugin-angular';
import inspect from 'vite-plugin-inspect';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  server:{
    hmr: false
  },
  plugins: [
    analog({
      liveReload: false,
      experimental: {
        useAngularCompilationAPI: false
      }
    }),
    // inspect({
    //   build: true
    // })
  ],
  experimental: {
    bundledDev: true
  }
}));
