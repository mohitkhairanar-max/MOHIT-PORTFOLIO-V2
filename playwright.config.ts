import { defineConfig } from "@playwright/test";
export default defineConfig({
  outputDir: `test-results/run-${Date.now()}`,
  webServer: {
    reuseExistingServer: true,
    command: "node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4201 --strictPort",
    url: "http://127.0.0.1:4201",
  },
  use: { baseURL: "http://127.0.0.1:4201", channel: "chrome" },
  timeout: 25000,
});
