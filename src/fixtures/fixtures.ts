import { test as base } from "@playwright/test";
import { registerConsentDismissHandlers } from "../core/consent/registerConsentDismissHandlers";

export const test = base.extend({
  page: async ({ page }, use) => {
    await registerConsentDismissHandlers(page);
    await use(page);
  },
});

export { expect } from "@playwright/test";
