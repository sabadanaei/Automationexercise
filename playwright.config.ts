import { defineConfig, devices } from "@playwright/test";
import { envConfig } from "./config/environment";

export default defineConfig({
  testDir: "./src/features",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 60 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  reporter: [
    ["html", { outputFolder: "reports/playwright-html", open: "never" }],
    ["list"],
  ],
  use: {
    baseURL: envConfig.baseUrl,
    headless: true,
    // Keep artifacts only for failures.
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    // video: "retain-on-failure",
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,
  },
  outputDir: "artifacts/test-results",
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
