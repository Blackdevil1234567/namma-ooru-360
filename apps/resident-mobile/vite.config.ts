import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@namma-ooru/design-tokens': path.resolve(__dirname, '../../packages/design-tokens/index.ts'),
      '@namma-ooru/translations': path.resolve(__dirname, '../../packages/translations/index.ts'),
      '@namma-ooru/shared-types': path.resolve(__dirname, '../../packages/shared-types/index.ts'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
});
