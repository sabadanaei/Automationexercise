import { expect, type Page } from "@playwright/test";

export async function expectVisible(page: Page, selector: string): Promise<void> {
  await expect(page.locator(selector)).toBeVisible();
}

export async function expectVisibleMany(page: Page, selectors: readonly string[]): Promise<void> {
  for (const selector of selectors) {
    await expectVisible(page, selector);
  }
}
