import { defineConfig } from "@playwright/test";
export default defineConfig({
  outputDir: `test-results/run-${Date.now()}`,
  globalSetup: "./tests/preview.ts",
  use: { baseURL: "http://127.0.0.1:4201", channel: "chrome" },
  timeout: 25000,
});
