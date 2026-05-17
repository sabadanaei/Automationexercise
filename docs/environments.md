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

- Keep CI on `qa` by default for stable, repeatable checks.
- Reserve `staging`/`prod` runs for dedicated workflows or scheduled jobs.
