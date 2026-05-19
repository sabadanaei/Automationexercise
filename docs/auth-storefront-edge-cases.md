# Auth storefront edge cases (manual exploration)

_Sync note: last captured from a hands-on pass on the live storefront (2026-05)._

Observed on **https://automationexercise.com** during interactive browser testing. Use this when extending Gherkin/Playwright coverage or debugging flaky auth flows.

## Login (`/login`)

| Scenario | Behavior |
|----------|----------|
| Empty submit | HTML5 validation; focus on first invalid field (email). No server round-trip. |
| Wrong password | Message: **`Your email or password is incorrect!`** |
| Malformed email (`type="email"`) | HTML5 blocks submit; focus on email. |
| Padded email (leading/trailing spaces) | Input is normalized/trimmed; login can **succeed** with correct password. |

## Logout

- Logout navigates toward **`/login`** and guest header (**Signup / Login**). Allow a short settle or URL/assert wait in automation.

## Signup step 1 (same page as login)

| Scenario | Behavior |
|----------|----------|
| Empty submit | HTML5 order: **Name**, then signup **Email Address**. |
| Email already registered | Message: **`Email Address already exist!`** (exact copy; note **“exist”**). |

## URL vs UI (important for assertions)

- After a **duplicate-email** signup attempt, the URL may be **`/signup`** while the visible UI is still the **combined login + signup** layout—not the full “Enter Account Information” form.
- Do **not** assert duplicate-email behavior from URL alone; assert the visible error text.

## Login while duplicate error is visible

- User can still **submit login** from that hybrid state; duplicate signup messaging does not block login.

## Authenticated user opens `/login`

- Site **redirects to `/` (home)**. Login form is not shown when a session exists.

## Post-registration

- **`/account_created` → Continue** lands on home with an **active session** (auto-logged in).
- Nav shows **Logged in as {name}** using the **signup step 1 display name**, not necessarily address first/last name from step 2.

## State-dependent duplicate signup

- The same email may **pass step 1** until an account **actually exists** on the environment; after that, step 1 returns the duplicate message above. Tests that assume a mailbox is “always duplicate” should pin data (env vars / isolated users).

## Not exhaustively verified here

- Date of birth left at default **Day / Month / Year** on step 2.
- Email case-sensitivity.
- Deep-linking to full `/signup` without step 1.
- **Delete Account** and re-registration behavior.
