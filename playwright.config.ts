import { defineConfig, devices } from "@playwright/test";
import { E2E_PREVIEW_SECRET } from "./e2e/preview-secret";

const PORT = 3000;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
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
  // Tests run against the production build, matching real behaviour.
  webServer: {
    command: "pnpm build && pnpm start",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Enable the draft-preview route for the content-publish spec. The secret
    // only needs to exist at runtime (next start); the build does not need it.
    // LEADS_E2E unlocks a test-only hook in the contact form action so the
    // enquiry spec can exercise the failed-send path (email fail@contact.test).
    // Never set in production.
    env: { KEYSTATIC_PREVIEW_SECRET: E2E_PREVIEW_SECRET, LEADS_E2E: "1" },
  },
});
