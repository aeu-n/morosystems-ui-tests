import type { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly menuToggle: Locator;
  readonly aboutUsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuToggle = page.getByRole('banner').getByLabel('Menu');
    this.aboutUsLink = page.getByRole('banner').getByRole('link', { name: 'O nás' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async openCareers(): Promise<void> {
    const careersLink = this.page.getByRole('banner').getByRole('link', { name: /kariéra/i });

    if (await this.menuToggle.isVisible()) {
      await this.menuToggle.click();
    } else {
      await this.aboutUsLink.hover();
      if (!await careersLink.isVisible({ timeout: 2_000 }).catch(() => false)) {
        await this.aboutUsLink.hover();
      }
    }
    await careersLink.click();
  }
}
