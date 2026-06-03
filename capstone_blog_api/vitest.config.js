import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.spec.js'],
    environment: 'node',
    pool: 'forks',
    sequence: { concurrent: false },
    setupFiles: ['./tests/setup.js'],
    testTimeout: 15_000,
    coverage: {
      reporter: ['text', 'lcov'],
      include: ['src/**/*.js'],
      exclude: ['src/index.js'],
    },
  },
});
