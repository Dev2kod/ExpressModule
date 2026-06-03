/**
 * vitest config for this chapter.
 *
 * Note: the root package.json has `"test": "vitest run"` which picks up this
 * file when tests are run from inside this folder. For chapter-specific runs
 * just point npm test at this folder.
 */

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.spec.ts'],
    environment: 'node',
    pool: 'forks', // avoid sharing state across files
    sequence: { concurrent: false },
    setupFiles: [],
    testTimeout: 15_000, // DB calls have warm-up cost
  },
});
