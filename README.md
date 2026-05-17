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

Shared/support folders:
- `config` - environment and runtime config
- `src/core` - shared abstractions (base pages, assertions, shared test data)
- `fixtures` - reusable test fixtures
- `data` - input/generated data
- `utils` - helper utilities
- `reports` - HTML and other reports
- `artifacts` - run artifacts (screenshots/videos/traces)
- `.github/workflows` - CI pipeline files
- `docs` - project strategy and conventions

## Playwright Setup

- `playwright.config.ts` is configured with:
  - `baseURL` from environment config
  - browsers: Chromium, Firefox, WebKit
  - retries/workers optimized for CI
  - reports in `reports/playwright-html`
  - test artifacts in `artifacts/test-results`
- test discovery from `src/features/**/tests/*.spec.ts`

## Environments

- `.env.prod`
- `.env.staging`
- `.env.qa`

Environment selection uses `TEST_ENV` and loads the matching `.env.*` file from `config/environment.ts`.

## Run Commands

- `npm install`
- `npx playwright install`
- `npm test` (prod)
- `npm run test:qa`
- `npm run test:staging`
- `npm run test:prod`
- `npm run test:ui`

## TypeScript Notes

- Node typings are included via `@types/node` for config files using `process.env`.
- `tsconfig.json` includes `"types": ["node", "@playwright/test"]`.

## Docs

- `docs/test-strategy.md`
- `docs/environments.md`
- `docs/selectors-guidelines.md`
