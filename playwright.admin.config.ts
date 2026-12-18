import { defineConfig, devices } from "@playwright/test";

/**
 * Separate Playwright project for the content editor (COMDIGIT-161.3).
 *
 * The main playwright.config.ts runs the PRODUCTION build, where Keystatic is in
 * GitHub mode (used by e2e/keystatic-admin.spec.ts to prove the editor is locked
 * down). This config instead runs `next dev`, where Keystatic is in LOCAL mode,
 * so the editor can be driven without GitHub to prove that creating and editing
 * content works. Different port so the two can coexist locally.
 */
const PORT = 3031;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e-admin",
  // Seed a stable insight on disk before `next dev` starts (so Keystatic scans
  // it at startup), and remove it (plus any created entries) afterwards.
  globalSetup: "./e2e-admin/seed.setup.ts",
  globalTeardown: "./e2e-admin/seed.teardown.ts",
  // Edits write to the working tree, so keep the admin specs serial.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // The Keystatic editor is a large client app; each route's first compile under
  // `next dev` is slow (tens of seconds), so allow generous per-test and
  // assertion timeouts. The explicit waits in the spec cover the cold compile.
  timeout: 240_000,
  expect: { timeout: 30_000 },
  reporter: process.env.CI
    ? [["list"], ["html", { open: "never", outputFolder: "playwright-report-admin" }]]
    : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `pnpm exec next dev --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
