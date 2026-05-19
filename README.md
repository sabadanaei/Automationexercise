# Automation Exercise Test Project

This repository is scaffolded for UI/API test automation against:

https://automationexercise.com/

## Portfolio Folder Strategy (Feature-Based POM)

Each feature has its own:
- `pages` (page objects)
- `selectors` (locators only)
- `tests` (spec files)

Example:
- `src/features/home/pages`
- `src/features/home/selectors`
- `src/features/home/tests`
- `src/features/auth/pages`
- `src/features/auth/selectors`
- `src/features/auth/tests`

Gherkin feature files:

- `features/*.feature` — scenarios aligned with `docs/test-strategy.md`; executed by **Cucumber** (Playwright-backed step definitions under `bdd/`).

Shared/support folders:

- `bdd/support` — Cucumber world and hooks (browser/context lifecycle)
- `bdd/step-definitions` — Playwright automation glue code for `.feature` steps
- `cucumber.js` — Cucumber profiles (`paths`, `require`, TypeScript via `ts-node`)
- `config` — environment and runtime config (`environment.ts`, `.env.*`)
- `src/core` — shared abstractions (base pages, assertions, consent helpers, shared test data under `src/core/data`)
- `src/fixtures` — Playwright fixture extensions (e.g. consent/cookie handling)
- `reports` — HTML and other reports (`reports/playwright-html` after a run)
- `artifacts` — run artifacts (screenshots/traces under `artifacts/test-results`)
- `.github/workflows/ci.yml` — GitHub Actions (lint-only for now)
- `docs` — project strategy and conventions

## Playwright Setup

- `playwright.config.ts` is configured with:
  - `testDir`: `./src/features`, `testMatch`: `**/*.spec.ts`
  - `baseURL` from `config/environment.ts` / `BASE_URL` / `TEST_ENV`
  - browsers: Chromium, Firefox, WebKit (local runs)
  - when `process.env.CI` is set: `retries: 2` and `workers: 1` (otherwise no retries); useful if you run Playwright inside a CI runner
  - reports in `reports/playwright-html`
  - test artifacts in `artifacts/test-results`
- Specs live under `src/features/**/tests/*.spec.ts`

## Cucumber / Gherkin (BDD)

Execution uses `@cucumber/cucumber` with Playwright (`bdd/support/hooks.ts` launches Chromium). Same `TEST_ENV` / `BASE_URL` rules as Playwright via `config/environment.ts`. If `npx playwright install` fails with **403** or timeouts (region/firewall), retry from another network/VPN or follow [Playwright’s install troubleshooting](https://playwright.dev/docs/browsers#install-behind-a-firewall-or-a-proxy) (proxies / download hosts).

- `npm run test:bdd` — run all scenarios (`TEST_ENV=prod`)
- `npm run test:bdd:qa` / `npm run test:bdd:staging` — other env files
- `npm run test:bdd:smoke` — scenarios tagged `@smoke` only
- `npx cucumber-js --dry-run` — verify steps match definitions without opening a browser

Checkout scenarios in `features/checkout.feature` expect real credentials:

- `BDD_USER_PASSWORD` (required to log in before checkout steps)
- `BDD_USER_EMAIL` (optional; overrides the email from the scenario outline)

Set these in your shell or in the relevant `.env.*` file for the environment you use.

**Editor:** this workspace recommends the Cucumber/Gherkin extension (see `.vscode/extensions.json`) for `.feature` syntax support.

## Environments

- `.env.prod`
- `.env.staging`
- `.env.qa`

Environment selection uses `TEST_ENV` and loads the matching `.env.*` file via `config/environment.ts` (dotenv).

## Run Commands

- `npm install`
- `npx playwright install`
- `npm run lint` — TypeScript check (`tsc --noEmit`)
- `npm test` / `npm run test:prod` — `TEST_ENV=prod`
- `npm run test:qa` — `TEST_ENV=qa`
- `npm run test:staging` — `TEST_ENV=staging`
- `npm run test:ui` — Playwright UI mode
- `npm run test:headed` — headed local run
- `npm run test:bdd` — Cucumber + Playwright against `features/*.feature` (`TEST_ENV=prod`; see **Cucumber / Gherkin** above)
- `npm run test:bdd:smoke` — Cucumber scenarios tagged `@smoke`
- `npm run report` — open the last HTML report (`reports/playwright-html`)

## CI (GitHub Actions)

- **Workflow:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) on **`push`** and **`pull_request`** targeting `main`.
- **Job:** `lint` installs dependencies (`npm ci`) then runs **`npm run lint`** (TypeScript `tsc --noEmit`). **Playwright E2E tests are not run in GitHub Actions** — use `npm test`, `npm run test:qa`, or `npm run test:bdd` locally.

## TypeScript Notes

- Node typings are included via `@types/node` for config files using `process.env`.
- `tsconfig.json` includes `"types": ["node", "@playwright/test"]`.

## Docs

- `docs/test-strategy.md`
- `docs/environments.md`
- `docs/selectors-guidelines.md`
- `docs/auth-storefront-edge-cases.md` — observed login/signup behaviors on the live storefront (for QA scenarios and stable assertions)
