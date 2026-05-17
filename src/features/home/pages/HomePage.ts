import type { Page } from "@playwright/test";
import { expectVisibleMany } from "../../../core/assertions/uiAssertions";
import { BasePage } from "../../../core/base/BasePage";
import { homeSelectors } from "../selectors/home.selectors";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.navigate("/");
  }

  async verifyHomeLoaded(): Promise<void> {
    await expectVisibleMany(this.page, [homeSelectors.logo, homeSelectors.homeMenu]);
  }
}
