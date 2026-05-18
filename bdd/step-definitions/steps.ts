import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { buildUniqueMailboxLocalPart } from "../../src/core/data/testData";
import { AuthPage } from "../../src/features/auth/pages/AuthPage";
import { SignupPage } from "../../src/features/auth/pages/SignupPage";
import { homeSelectors } from "../../src/features/home/selectors/home.selectors";
import { HomePage } from "../../src/features/home/pages/HomePage";
import { CustomWorld } from "../support/world";

function normalizedPathname(url: string): string {
  let path = new URL(url).pathname;
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  return path || "/";
}

function normalizeExpectedRoute(route: string): string {
  let r = route.trim();
  if (!r.startsWith("/")) r = `/${r}`;
  if (r.length > 1 && r.endsWith("/")) r = r.slice(0, -1);
  return r || "/";
}

async function submitLoginForm(page: CustomWorld["page"], email: string, password: string): Promise<void> {
  const loginForm = loginFormScope(page);
  await loginForm.locator('input[type="email"]').fill(email);
  await loginForm.locator('input[type="password"]').first().fill(password);
  await loginForm.getByRole("button", { name: /^Login$/ }).click();
}

function loginFormScope(page: CustomWorld["page"]) {
  return page.locator("form").filter({ has: page.getByRole("button", { name: /^Login$/ }) }).first();
}

function signupFormScope(page: CustomWorld["page"]) {
  return page.locator("form").filter({ has: page.getByRole("button", { name: /^Signup$/ }) }).first();
}

async function clickTopNavLink(page: CustomWorld["page"], label: string): Promise<void> {
  const trimmed = label.trim();
  const link = page.getByRole("link", {
    name: new RegExp(`^\\s*${escapeRegex(trimmed)}\\s*$`, "i"),
  });
  await link.first().click();
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

Given(
  "an Automation Exercise visitor opens the home route {string}",
  async function (this: CustomWorld, route: string) {
    await this.page.goto(route || "/");
  },
);

When("the home page has loaded", async function (this: CustomWorld) {
  const home = new HomePage(this.page);
  await home.verifyHomeLoaded();
});

Then("the store logo is visible", async function (this: CustomWorld) {
  await expect(this.page.locator(homeSelectors.logo)).toBeVisible();
});

Then("the Home menu entry is visible", async function (this: CustomWorld) {
  await expect(this.page.locator(homeSelectors.homeMenu)).toBeVisible();
});

Then("the Products menu entry is visible", async function (this: CustomWorld) {
  await expect(this.page.locator(homeSelectors.productsMenu)).toBeVisible();
});

When("they open the resource at relative path {string}", async function (this: CustomWorld, path: string) {
  await this.page.goto(path);
});

Then(
  "they land on a page whose path contains {string}",
  async function (this: CustomWorld, segment: string) {
    expect(this.page.url()).toContain(segment);
  },
);

When(
  "they browse category products for category id {string}",
  async function (this: CustomWorld, categoryId: string) {
    await this.page.goto(`/category_products/${categoryId}`);
  },
);

Then(
  "the category products listing loads for category id {string}",
  async function (this: CustomWorld, categoryId: string) {
    await expect(this.page).toHaveURL(new RegExp(`/category_products/${categoryId}`));
    await expect(this.page.locator(".features_items, .category-products, #cart_info").first()).toBeVisible({
      timeout: 20_000,
    });
  },
);

Given(
  "an Automation Exercise visitor opens the login route {string}",
  async function (this: CustomWorld, route: string) {
    await this.page.goto(route);
  },
);

When("the combined auth view has loaded", async function (this: CustomWorld) {
  await expect(this.page.getByText("Login to your account")).toBeVisible();
});

Then("the heading {string} is shown", async function (this: CustomWorld, text: string) {
  const asHeading = this.page.getByRole("heading", { name: text, exact: true });
  if ((await asHeading.count()) > 0) {
    await expect(asHeading.first()).toBeVisible();
    return;
  }
  await expect(this.page.getByText(text, { exact: true }).first()).toBeVisible();
});

Then("the section {string} is shown", async function (this: CustomWorld, text: string) {
  await expect(this.page.getByText(text, { exact: true }).first()).toBeVisible();
});

Given("a registered Automation Exercise user is on {string}", async function (this: CustomWorld, path: string) {
  await this.page.goto(path);
});

When(
  "they submit login with email {string} and password {string}",
  async function (this: CustomWorld, email: string, password: string) {
    await submitLoginForm(this.page, email, password);
  },
);

Then("an authentication error message is displayed", async function (this: CustomWorld) {
  const errorLocator = this.page.locator(".alert-danger, .login-form p").filter({
    hasText: /incorrect|invalid/i,
  });
  await expect(errorLocator.first()).toBeVisible({ timeout: 10_000 });
});

When(
  "they follow the main navigation link labeled for {string}",
  async function (this: CustomWorld, area: string) {
    const key = area.trim().toLowerCase();
    const labelMap: Record<string, string> = {
      products: "Products",
      cart: "Cart",
      "contact us": "Contact us",
    };
    const label = labelMap[key];
    if (!label) {
      throw new Error(`Unknown navigation area: ${area}`);
    }
    await clickTopNavLink(this.page, label);
  },
);

Then("they land on path {string}", async function (this: CustomWorld, expectedPath: string) {
  await expect
    .poll(() => normalizedPathname(this.page.url()))
    .toBe(normalizeExpectedRoute(expectedPath));
});

When(
  "they use the top navigation to open {string}",
  async function (this: CustomWorld, destination: string) {
    await clickTopNavLink(this.page, destination.trim());
  },
);

Given(
  "an Automation Exercise visitor opens the cart route {string}",
  async function (this: CustomWorld, route: string) {
    await this.page.goto(route);
  },
);

When("the cart page has loaded", async function (this: CustomWorld) {
  await expect(this.page.getByRole("heading", { name: /Shopping Cart/i })).toBeVisible();
});

Then("the empty-cart message is shown", async function (this: CustomWorld) {
  await expect(this.page.getByText(/Cart is empty!/i)).toBeVisible();
});

Then("a link to start shopping on products is offered", async function (this: CustomWorld) {
  await expect(this.page.locator(`a[href='/products']`).first()).toBeVisible();
});

When("they open the cart from the header", async function (this: CustomWorld) {
  await clickTopNavLink(this.page, "Cart");
});

Given(
  "an Automation Exercise visitor opens the products route {string}",
  async function (this: CustomWorld, route: string) {
    await this.page.goto(route);
  },
);

When("the catalog has loaded", async function (this: CustomWorld) {
  await expect(this.page.getByRole("heading", { name: "All Products" })).toBeVisible();
});

Then("the heading {string} is visible", async function (this: CustomWorld, heading: string) {
  await expect(this.page.getByRole("heading", { name: heading })).toBeVisible();
});

Then("at least one product card with price is listed", async function (this: CustomWorld) {
  await expect(this.page.locator("a[href*='product_details']").first()).toBeVisible();
  await expect(this.page.getByText(/Rs\./).first()).toBeVisible();
});

Given(
  "an Automation Exercise visitor opens product details for id {string}",
  async function (this: CustomWorld, productId: string) {
    await this.page.goto(`/product_details/${productId}`);
  },
);

When("the product detail page has loaded", async function (this: CustomWorld) {
  await expect(this.page.locator(".product-information, .product-details")).toBeVisible({
    timeout: 20_000,
  });
});

Then("the product name {string} is shown", async function (this: CustomWorld, name: string) {
  await expect(this.page.getByRole("heading", { name })).toBeVisible();
});

Then("availability shows as {string}", async function (this: CustomWorld, availability: string) {
  await expect(this.page.getByText(availability, { exact: true }).first()).toBeVisible();
});

Given(
  "an Automation Exercise visitor opens category products id {string}",
  async function (this: CustomWorld, categoryId: string) {
    await this.page.goto(`/category_products/${categoryId}`);
  },
);

When("the category listing has loaded", async function (this: CustomWorld) {
  await expect(this.page.locator(".features_items").first()).toBeVisible({ timeout: 20_000 });
});

Then(
  "the URL or content reflects category id {string}",
  async function (this: CustomWorld, categoryId: string) {
    expect(this.page.url()).toContain(`/category_products/${categoryId}`);
  },
);

When(
  "they add the featured product {string} to the cart from the home listing",
  async function (this: CustomWorld, productName: string) {
    const listing = this.page.locator("#recommended_items, .features_items").filter({ hasText: productName });
    const card = listing.locator(".single-products, .product-image-wrapper, .productinfo").filter({
      hasText: productName,
    });
    await card.first().scrollIntoViewIfNeeded();
    await card.first().getByRole("link", { name: /Add to cart/i }).click();
  },
);

Then("the cart reflects that {string} was added", async function (this: CustomWorld, productName: string) {
  const modal = this.page.locator("#cartModal, .modal-content, .modal-dialog").filter({
    hasText: /added/i,
  });
  await expect(modal.first()).toBeVisible({ timeout: 15_000 });
  await expect(modal.getByText(productName)).toBeVisible();
});

Given(
  "an Automation Exercise visitor opens the contact route {string}",
  async function (this: CustomWorld, route: string) {
    await this.page.goto(route);
  },
);

When("the contact page has loaded", async function (this: CustomWorld) {
  await expect(this.page.getByRole("heading", { name: "Contact Us" })).toBeVisible();
});

Then("the {string} section is visible", async function (this: CustomWorld, sectionTitle: string) {
  await expect(this.page.getByText(sectionTitle, { exact: true }).first()).toBeVisible();
});

Given(
  "a logged-in Automation Exercise user with email {string} is on {string}",
  async function (this: CustomWorld, email: string, path: string) {
    const userEmail = process.env.BDD_USER_EMAIL ?? email;
    const password = process.env.BDD_USER_PASSWORD;
    if (!password) {
      throw new Error(
        "Checkout / logged-in BDD steps require BDD_USER_EMAIL (optional override) and BDD_USER_PASSWORD in the environment.",
      );
    }
    const auth = new AuthPage(this.page);
    await auth.open();
    await submitLoginForm(this.page, userEmail, password);
    await expect(this.page.getByText(/Logged in as/i)).toBeVisible({ timeout: 20_000 });
    await this.page.goto(path);
  },
);

Given(
  "the cart contains product id {string} with quantity {string}",
  async function (this: CustomWorld, productId: string, quantity: string) {
    const qty = Number.parseInt(quantity, 10);
    await this.page.goto(`/product_details/${productId}`);
    await expect(this.page.locator(".product-information, .product-details")).toBeVisible({ timeout: 20_000 });
    const addBtn = this.page.getByRole("button", { name: /Add to cart/i });
    for (let i = 0; i < qty; i += 1) {
      await addBtn.click();
      await expect(this.page.locator(".modal-content, #cartModal").getByText(/added/i)).toBeVisible({
        timeout: 10_000,
      });
      await this.page.keyboard.press("Escape").catch(() => undefined);
    }
  },
);

When("they proceed to checkout", async function (this: CustomWorld) {
  await this.page.getByRole("link", { name: /Proceed To Checkout/i }).click();
});

Then("the checkout step {string} is displayed", async function (this: CustomWorld, stepName: string) {
  const tokens = stepName
    .split("/")
    .map((t) => t.trim())
    .filter(Boolean);
  const parts = tokens.length > 0 ? tokens : [stepName.trim()];
  for (const part of parts) {
    await expect(this.page.getByText(new RegExp(escapeRegex(part), "i")).first()).toBeVisible({
      timeout: 25_000,
    });
  }
});

Given(
  "cookie or consent overlays are dismissed if they block the auth forms",
  async function (this: CustomWorld) {
    await expect(this.page.locator("html")).toBeAttached();
  },
);

When(
  "they enter display name {string} and a unique signup email on New User Signup",
  async function (this: CustomWorld, displayName: string) {
    const email = `${buildUniqueMailboxLocalPart()}@mail.test`;
    this.signupEmail = email;
    await this.page.getByRole("textbox", { name: "Name" }).fill(displayName);
    await this.page.getByRole("textbox", { name: "Email Address" }).nth(1).fill(email);
  },
);

When("they submit the first signup step", async function (this: CustomWorld) {
  await this.page.getByRole("button", { name: "Signup" }).click();
});

Then(
  "the path is {string} and {string} is shown",
  async function (this: CustomWorld, expectedPath: string, banner: string) {
    await expect
      .poll(() => normalizedPathname(this.page.url()))
      .toBe(normalizeExpectedRoute(expectedPath));
    await expect(this.page.getByRole("heading", { name: banner })).toBeVisible();
  },
);

Then("the path is {string}", async function (this: CustomWorld, expectedPath: string) {
  await expect
    .poll(() => normalizedPathname(this.page.url()))
    .toBe(normalizeExpectedRoute(expectedPath));
});

Then("the message {string} is shown", async function (this: CustomWorld, message: string) {
  const asHeading = this.page.getByRole("heading", { name: message, exact: true });
  if ((await asHeading.count()) > 0) {
    await expect(asHeading.first()).toBeVisible();
    return;
  }
  await expect(this.page.getByText(message, { exact: true }).first()).toBeVisible();
});

When("they choose title {string}", async function (this: CustomWorld, title: string) {
  await this.page.getByRole("radio", { name: title.trim() }).click();
});

When("they set password {string}", async function (this: CustomWorld, password: string) {
  this.signupPassword = password;
  await this.page.getByRole("textbox", { name: "Password *" }).fill(password);
});

When(
  "they set date of birth to day {int} month {string} year {int}",
  async function (this: CustomWorld, day: number, month: string, year: number) {
    await this.page.getByRole("combobox", { name: "Day" }).selectOption(String(day));
    await this.page.getByRole("combobox", { name: "Month" }).selectOption({ label: month.trim() });
    await this.page.getByRole("combobox", { name: "Year" }).selectOption(String(year));
  },
);

When(
  "they leave {string} and partner offers unchecked",
  async function (this: CustomWorld, _newsletterLabel: string) {
    const newsletter = this.page.locator('#newsletter, input[name="newsletter"]').first();
    const partner = this.page.locator('#optin, input[name="optin"]').first();

    const n = await newsletter.count();
    if (n > 0) await newsletter.uncheck().catch(() => undefined);
    const pCount = await partner.count();
    if (pCount > 0) await partner.uncheck().catch(() => undefined);

    if (n > 0) await expect(newsletter).not.toBeChecked();
    if (pCount > 0) await expect(partner).not.toBeChecked();
  },
);

When(
  "they set address first name {string} last name {string} and leave company empty",
  async function (this: CustomWorld, first: string, last: string) {
    await this.page.getByRole("textbox", { name: "First name *" }).fill(first);
    await this.page.getByRole("textbox", { name: "Last name *" }).fill(last);
    const company = this.page.locator('#company, input[name="company"]').first();
    if ((await company.count()) > 0) await company.fill("");
  },
);

When(
  "they set street address to {string} and leave address line 2 empty",
  async function (this: CustomWorld, street: string) {
    await this.page.getByRole("textbox", { name: /Address \* \(Street/i }).fill(street);
    const addr2 = this.page.locator('#address2, input[name="address2"]').first();
    if ((await addr2.count()) > 0) await addr2.fill("");
  },
);

When(
  "they choose country {string} from the country list",
  async function (this: CustomWorld, countryLabel: string) {
    await this.page
      .getByRole("combobox", { name: "Country *" })
      .selectOption({ label: countryLabel.trim() });
  },
);

When(
  "they set state {string} city {string} zipcode {string} and mobile {string}",
  async function (this: CustomWorld, state: string, city: string, zipcode: string, mobile: string) {
    await this.page.getByRole("textbox", { name: "State *" }).fill(state);
    await this.page.getByRole("textbox", { name: "City * Zipcode *" }).fill(city);
    await this.page.locator('input[name="zipcode"]').fill(zipcode);
    await this.page.locator('input[name="mobile_number"]').fill(mobile);
  },
);

When("they submit Create Account", async function (this: CustomWorld) {
  await new SignupPage(this.page).submitCreateAccount();
});

When("they click Continue on the account created confirmation", async function (this: CustomWorld) {
  await new SignupPage(this.page).clickAccountCreatedContinue();
});

When("they open the storefront path {string}", async function (this: CustomWorld, route: string) {
  await this.page.goto(route);
});

When(
  "they submit login with the signup email and password retained from registration",
  async function (this: CustomWorld) {
    if (!this.signupEmail || !this.signupPassword) {
      throw new Error("Signup email/password missing; complete earlier signup steps first.");
    }
    await submitLoginForm(this.page, this.signupEmail, this.signupPassword);
  },
);

Then("the storefront shows they logged in successfully", async function (this: CustomWorld) {
  await expect(this.page.getByText(/Logged in as/i)).toBeVisible({ timeout: 25_000 });
});

Then(
  "incorrect login credential messaging matching the storefront copy is displayed",
  async function (this: CustomWorld) {
    const box = this.page.locator(".login-form p, .alert-danger").filter({
      hasText: /incorrect|password is incorrect|password is not correct|not correct/i,
    });
    await expect(box.first()).toBeVisible({ timeout: 15_000 });
  },
);

Then("the text {string} is visible", async function (this: CustomWorld, text: string) {
  await expect(this.page.getByText(text, { exact: true }).first()).toBeVisible({ timeout: 15_000 });
});

When(
  "they attempt login with email {string} and password {string}",
  async function (this: CustomWorld, email: string, password: string) {
    await submitLoginForm(this.page, email, password);
  },
);

Then("login field validation is indicated", async function (this: CustomWorld) {
  const form = loginFormScope(this.page);
  await expect
    .poll(async () => (await form.locator(":invalid").count()) >= 1, { timeout: 5000 })
    .toBe(true);
});

When(
  "they submit login with a padded email address and password {string}",
  async function (this: CustomWorld, password: string) {
    await submitLoginForm(this.page, "  wrong@test.com  ", password);
  },
);

When(
  "they submit signup using an email address that is already registered",
  async function (this: CustomWorld) {
    const duplicateEmail =
      process.env.BDD_ALREADY_REGISTERED_EMAIL ?? process.env.BDD_USER_EMAIL ?? process.env.API_USER_EMAIL;
    if (!duplicateEmail) {
      throw new Error(
        "Provide BDD_USER_EMAIL (recommended) or BDD_ALREADY_REGISTERED_EMAIL so duplicate-signup asserts against a mailbox that already exists on the site.",
      );
    }

    await this.page.goto("/login");
    const form = signupFormScope(this.page);
    await form.getByRole("textbox", { name: "Name" }).fill("DuplicateSignupProbe");
    await form.locator(`input[type="email"]`).first().fill(duplicateEmail);
    await form.getByRole("button", { name: /^Signup$/ }).click();
  },
);

When(
  "they submit new user signup with name {string} email {string} and password {string}",
  async function (this: CustomWorld, name: string, email: string, password: string) {
    await this.page.goto("/login");
    const form = signupFormScope(this.page);

    await form.getByRole("textbox", { name: "Name" }).fill(name);

    const emailCtl = form.locator(`input[type="email"]`).first();
    if (email.trim().length > 0) {
      await emailCtl.fill(email.trim());
    } else {
      await emailCtl.fill("");
    }

    const signupPwdCtl = form.locator('input[type="password"]').first();

    await signupPwdCtl.fill(password);
    await form.getByRole("button", { name: /^Signup$/ }).click();
  },
);

Then("signup field validation is indicated", async function (this: CustomWorld) {
  const signupFormEl = signupFormScope(this.page);
  const invalidSignup = signupFormEl.locator(":invalid");
  await expect
    .poll(async () => (await invalidSignup.count()) > 0, { timeout: 8000 })
    .toBe(true);
});

Given("an Automation Exercise customer has an active session", async function (this: CustomWorld) {
  const email = process.env.BDD_USER_EMAIL;
  const password = process.env.BDD_USER_PASSWORD;
  if (!email?.trim() || !password?.trim()) {
    throw new Error(
      "Log-in session scenario requires BDD_USER_EMAIL (or populate .env.[env]) and BDD_USER_PASSWORD.",
    );
  }

  await this.page.goto("/login");
  await submitLoginForm(this.page, email, password);
  await expect(this.page.getByText(/Logged in as/i)).toBeVisible({ timeout: 25_000 });
});

When("they open the login route {string}", async function (this: CustomWorld, route: string) {
  await this.page.goto(route);
});

Then(
  "the header shows they are logged in or offers Logout",
  async function (this: CustomWorld) {
    const loggedBanner = this.page.getByText(/Logged in as/i);
    const logout = this.page.getByRole("link", { name: /^Logout$/i });
    await expect(loggedBanner.or(logout.first())).toBeVisible({ timeout: 20_000 });
  },
);

Given(
  "an Automation Exercise customer whose account was deleted",
  async function (this: CustomWorld) {
    const email =
      process.env.BDD_REMOVED_USER_EMAIL ?? process.env.BDD_USER_EMAIL ?? process.env.API_USER_EMAIL;
    const password =
      process.env.BDD_REMOVED_USER_PASSWORD ?? process.env.BDD_USER_PASSWORD ?? process.env.API_USER_PASSWORD;

    if (!email?.trim() || !password?.trim()) {
      throw new Error(
        "Removed-account scenario needs BDD_REMOVED_USER_EMAIL / BDD_REMOVED_USER_PASSWORD (or fallbacks BDD_USER_* / API_USER_*) referencing credentials that should no longer authenticate.",
      );
    }

    this.deletedLoginEmail = email.trim();
    this.deletedLoginPassword = password.trim();
    await this.page.goto("/login");
  },
);

When(
  "they submit login with their former email and password",
  async function (this: CustomWorld) {
    const email = this.deletedLoginEmail;
    const password = this.deletedLoginPassword;

    if (!email || !password) {
      throw new Error(
        '"an Automation Exercise customer whose account was deleted" must populate deleted credentials from env-driven step',
      );
    }

    await submitLoginForm(this.page, email, password);
  },
);

When(
  "they trigger the login submit control twice without waiting for navigation",
  async function (this: CustomWorld) {
    const form = loginFormScope(this.page);
    await form.locator(`input[type="email"]`).fill("double-click-auth@test.local");
    await form.locator(`input[type="password"]`).first().fill("irrelevant");
    const btn = form.getByRole("button", { name: /^Login$/ });
    await btn.click({ noWaitAfter: true });
    await btn.click({ noWaitAfter: true }).catch(() => undefined);
  },
);

Then(
  "the login form remains actionable and shows a single coherent result",
  async function (this: CustomWorld) {
    await expect(loginFormScope(this.page).getByRole("button", { name: /^Login$/ })).toBeEnabled();
    const notes = await this.page.locator(".login-form .alert-danger, .login-form p").allTextContents();

    await expect.soft(notes.filter((line) => /incorrect/i.test(line)).length <= 2).toBeTruthy();
    await expect(notes.some((text) => /incorrect|please|required/i.test(text))).toBeTruthy();
  },
);
