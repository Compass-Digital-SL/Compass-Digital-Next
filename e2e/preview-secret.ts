/**
 * Shared preview secret for the content-publish e2e (COMDIGIT-161.4). The
 * Playwright webServer is started with KEYSTATIC_PREVIEW_SECRET set to this
 * value (see playwright.config.ts), and the spec builds its preview links with
 * the same value. Test-only — never a real secret.
 */
export const E2E_PREVIEW_SECRET = "e2e-preview-secret-do-not-use-in-prod";
