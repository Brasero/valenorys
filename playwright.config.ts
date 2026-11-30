import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:3335',
    trace: 'retain-on-failure',
    reducedMotion: 'reduce',
    launchOptions: process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : {},
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node ace migration:run && node ace serve --no-clear',
    url: 'http://127.0.0.1:3335/sante',
    env: {
      HOST: '127.0.0.1',
      PORT: '3335',
      APP_URL: 'http://127.0.0.1:3335',
      DB_DATABASE: `e2e-${Date.now()}.sqlite3`,
      SESSION_DRIVER: 'cookie',
    },
    reuseExistingServer: false,
    timeout: 90000,
  },
})
