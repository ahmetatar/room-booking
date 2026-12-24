import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

// The AC tests' runner config: every Run passes it (-c e2e/playwright.config.ts), so no config outside e2e/ is read.
// The tests start their own app on this port, apart from the one Start in REFERENCES.md runs.
const port = 3100;

export default defineConfig({
  testDir: './acceptance',
  outputDir: '../test-results',
  reporter: [['list'], ['./strict-reporter.ts']],
  forbidOnly: true,
  retries: 0,
  use: { baseURL: `http://localhost:${port}`, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run dev -- --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
    // A new database for every run, never the developer's.
    env: { DATABASE_PATH: join(tmpdir(), `room-booking-e2e-${process.pid}-${Date.now()}`, 'test.db') },
  },
});
