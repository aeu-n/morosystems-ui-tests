import { test, expect } from '@fixtures/pages.fixture.js';
import { env } from '@config/env.js';

for (const city of env.PREFERRED_CITIES) {
  test(`Careers → filter by city [${city}]`, { tag: '@smoke' }, async ({
    page,
    homePage,
    careersPage,
  }) => {
    await test.step('Open homepage', async () => {
      await homePage.goto();
      await expect(page).toHaveURL(/morosystems\.cz/);
    });

    await test.step('Navigate to Careers', async () => {
      await homePage.openCareers();
      await expect(page).toHaveURL(/\/kariera/);
      await expect(careersPage.heading).toBeVisible();
    });

    let baseline = 0;

    await test.step('Capture baseline (all positions visible)', async () => {
      await careersPage.clickCityChip('Všechna města');
      await expect(careersPage.positionCards).not.toHaveCount(0);
      baseline = await careersPage.positionCards.count();
    });

    await test.step('Filter by preferred city', async () => {
      await careersPage.clickCityChip(city);
    });

    await test.step('Validate filtered results', async () => {
      const cards = await careersPage.positionCards.all();
      expect(cards.length).toBeGreaterThan(0);

      for (const card of cards) {
        await expect(card).toContainText(city, { ignoreCase: true });
      }

      expect(baseline).toBeGreaterThan(0);
      expect(cards.length).toBeLessThanOrEqual(baseline);
    });

    await test.step('Sanity checks', async () => {
      await expect(page).toHaveTitle(/kariéra/i);
    });
  });
}
