import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./__tests__/setup.ts'],
    include: ['__tests__/**/*.test.{ts,tsx}'],
    // macOS writes AppleDouble "._*" files on non-HFS volumes; they are not tests.
    exclude: ['**/node_modules/**', '**/._*'],
    passWithNoTests: true,
  },
});
