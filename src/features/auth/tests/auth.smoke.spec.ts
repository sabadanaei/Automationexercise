import { test } from "../../../fixtures/fixtures";
import { AuthPage } from "../pages/AuthPage";

test.describe("Auth feature", () => {
  test("should load login page", async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.open();
    await authPage.verifyLoginViewLoaded();
  });
});
