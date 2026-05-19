# Environments

Environment selection is controlled by the `TEST_ENV` variable.

## Supported Values

- `qa`
- `staging`
- `prod` (default)

## How It Works

- `config/environment.ts` loads `.env.<TEST_ENV>`.
- `BASE_URL` is read from the selected env file.
- If not provided, base URL falls back to `https://automationexercise.com`.

## Commands

- `npm test` -> runs with `TEST_ENV=prod`
- `npm run test:qa`
- `npm run test:staging`
- `npm run test:prod`

## CI Recommendation

The default GitHub workflow (`.github/workflows/ci.yml`) currently runs **TypeScript lint only** — no UI tests against deployed environments yet.

When you add Playwright (or API) jobs back to Actions:

- Prefer `qa` for stable, repeatable checks.
- Reserve `staging`/`prod` for dedicated workflows or scheduled jobs.
