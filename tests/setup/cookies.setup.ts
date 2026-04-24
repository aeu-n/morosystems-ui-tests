import { test as setup } from '@playwright/test';

const STORAGE_STATE_PATH = 'test-results/.cookies/state.json';

// eslint-disable-next-line playwright/expect-expect -- setup test saves storage state, no assertions needed
setup('dismiss cookie banner', async ({ page }) => {
  await page.goto('/');

  const acceptButton = page.getByRole('button', { name: /přijmout|souhlasím|accept/i });
  try {
    await acceptButton.click({ timeout: 5_000 });
  } catch {
    // No cookie banner — continue
  }

  await page.context().storageState({ path: STORAGE_STATE_PATH });
});
