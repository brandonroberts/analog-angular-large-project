/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analogAngular from '@analogjs/vite-plugin-angular';
import { angular } from '@oxc-angular/vite';
import inspect from 'vite-plugin-inspect';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    // analogAngular(),
    angular()
    // inspect({
    //   build: true
    // })
  ],
}));
