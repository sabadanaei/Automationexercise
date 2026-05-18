import { expect, type Page } from "@playwright/test";
import { BasePage } from "../../../core/base/BasePage";
import type { FullSignupProfile } from "../../../core/data/testData";

export class SignupPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /** Step 1: `/login` New User Signup! (name + email only). Lands on `/signup`. */
  async startFromLoginWithNewUser(displayName: string, email: string): Promise<void> {
    await this.navigate("/login");
    await this.page.getByRole("textbox", { name: "Name" }).fill(displayName);
    await this.page.getByRole("textbox", { name: "Email Address" }).nth(1).fill(email);
    await this.page.getByRole("button", { name: "Signup" }).click();
    await expect(this.page).toHaveURL(/\/signup(?:$|\?)/);
    await expect(this.page.getByRole("heading", { name: "Enter Account Information" })).toBeVisible();
  }

  /** Step 2: full form on `/signup` before Create Account. Leaves company + address line 2 empty; skips marketing checkboxes. */
  async completeRegistrationDetails(profile: FullSignupProfile): Promise<void> {
    const honorific = profile.title === "Mr" ? "Mr." : "Mrs.";
    await this.page.getByRole("radio", { name: honorific }).click();
    await this.page.getByRole("textbox", { name: "Password *" }).fill(profile.password);

    await this.page.getByRole("combobox", { name: "Day" }).selectOption(profile.day);
    await this.page.getByRole("combobox", { name: "Month" }).selectOption({ label: profile.month });
    await this.page.getByRole("combobox", { name: "Year" }).selectOption(profile.year);

    await this.page.getByRole("textbox", { name: "First name *" }).fill(profile.addressFirstName);
    await this.page.getByRole("textbox", { name: "Last name *" }).fill(profile.addressLastName);
    await this.page.getByRole("textbox", { name: /Address \* \(Street/ }).fill(profile.street);

    await this.page.getByRole("combobox", { name: "Country *" }).selectOption({ label: profile.countryOptionLabel });
    await this.page.getByRole("textbox", { name: "State *" }).fill(profile.state);
    await this.page.getByRole("textbox", { name: "City * Zipcode *" }).fill(profile.city);
    await this.page.locator('input[name="zipcode"]').fill(profile.zipcode);
    await this.page.locator('input[name="mobile_number"]').fill(profile.mobile);
  }

  async submitCreateAccount(): Promise<void> {
    await this.page.getByRole("button", { name: "Create Account" }).click();
  }

  /** Lands on homepage with member session per site UX after successful registration. */
  async clickAccountCreatedContinue(): Promise<void> {
    const continueCtl = this.page
      .getByRole("link", { name: /^Continue$/i })
      .or(this.page.getByRole("button", { name: /^Continue$/i }));
    await continueCtl.first().click();
  }

  async expectAccountCreated(): Promise<void> {
    await expect(this.page).toHaveURL(/\/account_created(?:$|\?)/);
    await expect(this.page.getByRole("heading", { name: "Account Created!" })).toBeVisible();
  }
}
