import { expect, type Page } from "@playwright/test";
import { homeSelectors } from "../selectors/home.selectors";

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  async verifyHomeLoaded(): Promise<void> {
    await expect(this.page.locator(homeSelectors.logo)).toBeVisible();
    await expect(this.page.locator(homeSelectors.homeMenu)).toBeVisible();
  }
}
