import { expect, type Page } from "@playwright/test";
import { authSelectors } from "../selectors/auth.selectors";

export class AuthPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto("/login");
  }

  async verifyLoginViewLoaded(): Promise<void> {
    await expect(this.page.locator(authSelectors.loginFormTitle)).toBeVisible();
  }
}
