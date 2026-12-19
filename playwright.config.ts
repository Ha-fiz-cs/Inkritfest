import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  timeout: 90000,
  workers: 1,
  use: {
    channel: "chrome",
    baseURL: "http://127.0.0.1:4188",
    timezoneId: "America/New_York",
    launchOptions: { args: ["--disable-webgl"] },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4188 --strictPort",
    url: "http://127.0.0.1:4188",
    reuseExistingServer: true,
  },
});
