import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, type Browser } from "@playwright/test";
import { envConfig } from "../../config/environment";
import { registerConsentDismissHandlers } from "../../src/core/consent/registerConsentDismissHandlers";
import { CustomWorld } from "./world";

setDefaultTimeout(90 * 1000);

let browser: Browser | undefined;

BeforeAll(async () => {
  browser = await chromium.launch({ headless: true });
});

AfterAll(async () => {
  await browser?.close();
  browser = undefined;
});

Before(async function (this: CustomWorld) {
  if (!browser) {
    throw new Error("Playwright browser was not started");
  }
  this.context = await browser.newContext({ baseURL: envConfig.baseUrl });
  this.page = await this.context.newPage();
  await registerConsentDismissHandlers(this.page);
});

After(async function (this: CustomWorld) {
  await this.page?.close().catch(() => undefined);
  await this.context?.close().catch(() => undefined);
});
