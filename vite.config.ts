/// <reference types="vitest/config" />
import { defineConfig } from 'vite';

// `base: './'` keeps every asset URL relative, so the build works both at the
// domain root and under a GitHub Pages sub-path (e.g. /MGUK-KERS-Simulator/).
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    outDir: 'dist',
    sourcemap: true,
    // The only chunk above Vite's 500 kB default is three.js (~511 kB minified),
    // which is lazy-loaded with the 3D simulators and is not in the initial
    // bundle (DECISIONS D4/D9/D12). Any other chunk above 600 kB still warns.
    chunkSizeWarningLimit: 600,
  },
  test: {
    // Pure-logic tests run in Node. UI tests opt into a DOM with the per-file
    // pragma `// @vitest-environment jsdom`.
    environment: 'node',
    include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/main.ts'],
      reporter: ['text', 'html', 'lcov'],
      // docs/ARCHITECTURE.md: the physics core stays at or above 95 %.
      thresholds: {
        'src/physics/**': { statements: 95, branches: 95, functions: 95, lines: 95 },
      },
    },
  },
});
