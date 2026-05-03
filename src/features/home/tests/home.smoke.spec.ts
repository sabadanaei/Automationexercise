import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test.describe("Home feature", () => {
  test("should load the home page", async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.verifyHomeLoaded();
  });
});
