import { test as base } from '@playwright/test';
import { HomePage } from '@pages/home.page.js';
import { CareersPage } from '@pages/careers.page.js';

interface PageFixtures {
  homePage: HomePage;
  careersPage: CareersPage;
}

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  careersPage: async ({ page }, use) => {
    await use(new CareersPage(page));
  },
});

export { expect } from '@playwright/test';
