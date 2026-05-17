import type { Page } from "@playwright/test";
import { expectVisible } from "../../../core/assertions/uiAssertions";
import { BasePage } from "../../../core/base/BasePage";
import { authSelectors } from "../selectors/auth.selectors";

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.navigate("/login");
  }

  async verifyLoginViewLoaded(): Promise<void> {
    await expectVisible(this.page, authSelectors.loginFormTitle);
  }
}
