import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for `e2e/checks.spec.ts`: console errors, layout
 * invariants and filter-cache behaviour, each asserted directly with no
 * pixel baselines.
 *
 * Chromium only, on purpose: backdrop-filter refraction runs in Chromium.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 900 },
        deviceScaleFactor: 1,
        colorScheme: 'light',
      },
    },
  ],

  // Only manage a server when we are not pointed at one. Setting BASE_URL lets
  // the suite run against an already-running instance — a `next start` you are
  // keeping warm across several runs, or the deployed site.
  ...(process.env.BASE_URL
    ? {}
    : {
        webServer: {
          // `www...` is www *and its dependencies*. Plain `pnpm build` here runs
          // only this app's own script, which skips turbo and therefore never
          // builds packages/glass — fine on a machine where dist already exists,
          // a module-not-found on a clean checkout.
          command: 'pnpm --filter=www... build && pnpm start',
          url: 'http://localhost:4000',
          reuseExistingServer: !process.env.CI,
          timeout: 300_000,
        },
      }),
});
