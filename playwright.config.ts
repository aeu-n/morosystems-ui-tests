import { defineConfig, devices } from '@playwright/test';
import { env } from '@config/env.js';

const COOKIES_STATE = 'test-results/.cookies/state.json';

// Responsive projects verify layout, not filter logic — one random city is enough.
// CI sets RESPONSIVE_CITY; locally defaults to the first city.
const responsiveCity = process.env['RESPONSIVE_CITY'] ?? env.PREFERRED_CITIES[0]!;
const responsiveGrep = new RegExp(`\\[${responsiveCity}\\]`);

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  workers: process.env['CI'] ? 1 : 3,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.BASE_URL,
    headless: env.HEADLESS,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    launchOptions: {
      slowMo: env.SLOW_MO_MS,
    },
  },
  projects: [
    {
      name: 'setup',
      testDir: './tests/setup',
      testMatch: '*.setup.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: COOKIES_STATE },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'], storageState: COOKIES_STATE },
    },
    {
      name: 'webkit',
      dependencies: ['setup'],
      use: { ...devices['Desktop Safari'], storageState: COOKIES_STATE },
    },
    // Responsive projects — run ALL specs at different viewports
    {
      name: 'responsive-mobile',
      dependencies: ['setup'],
      grep: responsiveGrep,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 375, height: 812 },
        storageState: COOKIES_STATE,
      },
    },
    {
      name: 'responsive-tablet',
      dependencies: ['setup'],
      grep: responsiveGrep,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 768, height: 1024 },
        storageState: COOKIES_STATE,
      },
    },
    {
      name: 'responsive-desktop',
      dependencies: ['setup'],
      grep: responsiveGrep,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        storageState: COOKIES_STATE,
      },
    },
  ],
});
