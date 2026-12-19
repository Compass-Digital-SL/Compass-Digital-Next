import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      // The real `server-only` module throws on import outside React Server;
      // in jsdom unit tests we stub it so pages/components that reach the lead
      // hand-off (which imports @/env) can render. The Next build is unaffected.
      "server-only": resolve(__dirname, "src/test/server-only-stub.ts"),
    },
  },
});
