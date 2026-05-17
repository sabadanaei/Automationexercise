import type { Locator, Page } from "@playwright/test";

/** Third-party CMP iframes we try to close when they block actions. */
const CMP_IFRAME_SELECTORS = [
  'iframe[id^="sp_message_iframe_"]',
  'iframe[title*="SP Consent" i]',
  'iframe[src*="privacy-center" i]',
] as const;

async function clickIfBlocking(overlay: Locator): Promise<void> {
  try {
    await overlay.click({ timeout: 4000 });
  } catch {
    // Another handler may have closed it, or the overlay detached.
  }
}

/**
 * Registers Playwright locator handlers so consent / cookie overlays that block
 * pointer events are dismissed automatically whenever they interfere with actions.
 *
 * Intended for flaky third-party CMPs that can appear on any navigation.
 */
export async function registerConsentDismissHandlers(page: Page): Promise<void> {
  const overlayRoot = page
    .getByRole("dialog")
    .or(page.locator('[aria-modal="true"]'));

  const affirmativeNames = [
    /^Consent$/i,
    /^Accept( all(?: cookies)?)?$/i,
    /^Agree$/i,
    /^OK$/i,
    /^Got it$/i,
    /^Continue$/i,
  ];

  for (const name of affirmativeNames) {
    await page.addLocatorHandler(
      overlayRoot.getByRole("button", { name }),
      clickIfBlocking,
    );
  }

  /**
   * Some CMPs sit in cross-origin frames; scoped dialog locators miss them.
   * Each selector gets its own handler so whichever frame mounts first is covered.
   */
  for (const frameSelector of CMP_IFRAME_SELECTORS) {
    const iframe = page.frameLocator(frameSelector);
    for (const name of affirmativeNames) {
      await page.addLocatorHandler(
        iframe.getByRole("button", { name }),
        clickIfBlocking,
      );
    }
  }
}
