import { type Page, type Locator, expect } from '@playwright/test';

export class CareersPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly positionCards: Locator;
  readonly cityFilterTrigger: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /koho hledáme/i });
    this.positionCards = page.locator('.c-positions__link:visible');
    this.cityFilterTrigger = page.locator('.inp-custom-select__select');
  }

  async ensureFilterVisible(): Promise<void> {
    if (await this.cityFilterTrigger.isVisible()) return;
    await this.cityFilterTrigger.scrollIntoViewIfNeeded();
  }

  async clickCityChip(city: string): Promise<void> {
    await this.ensureFilterVisible();
    const option = this.page.locator('.js-filter__link').filter({ hasText: city });
    await this.cityFilterTrigger.click();
    await option.waitFor({ state: 'attached' });
    await option.dispatchEvent('click');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.positionCards.first()).toBeVisible();
  }
}
