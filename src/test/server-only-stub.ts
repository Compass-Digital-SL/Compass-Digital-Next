/**
 * Test stub for the `server-only` package.
 *
 * The real `server-only` module throws on import outside a React Server
 * environment, which is exactly what it's for in the app. In unit tests we
 * render Server/Client components in jsdom, so vitest aliases `server-only` to
 * this empty module (see vitest.config.ts). Server-only guarantees still hold
 * in the real Next.js build, which does not use this alias.
 */
export {};
