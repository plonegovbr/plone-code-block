import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    // Testing Library cleans the page up after each test with the global
    // `afterEach`.
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
