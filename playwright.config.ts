import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

const qaseEnabled =
  process.env.QASE_MODE === 'testops' &&
  Boolean(process.env.QASE_TESTOPS_API_TOKEN) &&
  Boolean(process.env.QASE_TESTOPS_PROJECT);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: qaseEnabled
    ? [
        ['list'],
        [
          'playwright-qase-reporter',
          {
            mode: 'testops',
            testops: {
              api: {
                token: process.env.QASE_TESTOPS_API_TOKEN!,
              },
              project: process.env.QASE_TESTOPS_PROJECT!,
              run: {
                title: process.env.QASE_TESTOPS_RUN_TITLE ?? 'Playwright — Sauce Demo E2E',
                complete: true,
              },
            },
          },
        ],
      ]
    : [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
