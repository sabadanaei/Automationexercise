import type { Locator, Page } from "@playwright/test";

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  protected async navigate(pathname: string): Promise<void> {
    await this.page.goto(pathname);
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
