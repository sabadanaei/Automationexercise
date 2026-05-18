import { buildUniqueMailboxLocalPart, mrsSabaFullSignupExample } from "../../../core/data/testData";
import { test } from "../../../fixtures/fixtures";
import { SignupPage } from "../pages/SignupPage";

test.describe("Auth — full signup", () => {
  test("completes two-step registration and reaches account created", async ({ page }, testInfo) => {
    const signupPage = new SignupPage(page);
    const uniqueEmail = `${buildUniqueMailboxLocalPart()}.${testInfo.parallelIndex}@mail.test`;

    await signupPage.startFromLoginWithNewUser(mrsSabaFullSignupExample.displayName, uniqueEmail);
    await signupPage.completeRegistrationDetails(mrsSabaFullSignupExample);
    await signupPage.submitCreateAccount();
    await signupPage.expectAccountCreated();
  });
});
