# Test Strategy

This project follows a feature-based Page Object Model (POM) structure.

## Scope

- UI smoke scenarios for critical user journeys.
- Environment-based execution using `TEST_ENV`.
- Cross-browser support is configured in Playwright, while CI focuses on Chromium for fast feedback.

## Test Levels

- **Smoke tests**: Critical path checks for application availability and core flows.
- **Feature tests**: Organized under `src/features/<feature>/tests`.

## Folder Rules

- Keep feature-specific code inside each feature folder:
  - `pages`
  - `selectors`
  - `tests`
- Put reusable logic in shared abstractions under `src/core`.

## CI Policy

- Run lint/type-check before tests.
- Run QA environment tests in CI.
- Publish Playwright report and failed test artifacts as build artifacts.
