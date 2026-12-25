import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

// The AC tests' runner config: every Run passes it (-c e2e/playwright.config.ts), so no config outside e2e/ is read.
// The tests start their own app on this port, apart from the one Start in REFERENCES.md runs.
const port = 3100;

// A new database and clock for every run, never the developer's. Set once: the test workers load this file again and
// inherit these, so the helpers and the app use the same files.
const files = join(tmpdir(), `room-booking-e2e-${process.pid}-${Date.now()}`);
process.env.E2E_DATABASE_PATH ??= join(files, 'test.db');
process.env.E2E_CLOCK_FILE ??= join(files, 'clock');
mkdirSync(dirname(process.env.E2E_CLOCK_FILE), { recursive: true });

// Not Istanbul, so that a time read in the machine's own zone is wrong.
const timezone = 'America/New_York';

export default defineConfig({
  testDir: './acceptance',
  outputDir: '../test-results',
  reporter: [['list'], ['./strict-reporter.ts']],
  forbidOnly: true,
  retries: 0,
  workers: 1, // the tests share one app, its database and its clock
  use: { baseURL: `http://localhost:${port}`, actionTimeout: 10_000, trace: 'retain-on-failure', timezoneId: timezone },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run dev -- --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      DATABASE_PATH: process.env.E2E_DATABASE_PATH,
      E2E_CLOCK_FILE: process.env.E2E_CLOCK_FILE,
      NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --import ${pathToFileURL(join(__dirname, 'helpers/clock.mjs'))}`,
      TZ: timezone,
    },
  },
});
