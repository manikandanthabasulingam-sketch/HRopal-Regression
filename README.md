# HRopal Regression Suite

Playwright + TypeScript end-to-end tests for HRopal, using the Page Object Model.

## Setup

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env        # fill in BASE_URL and a test account
```

For several environments, create `.env.qa`, `.env.staging` and so on, then run with `ENV=qa npm test`.

## Running

| Command | Purpose |
|---|---|
| `npm test` | All tests, all browsers |
| `npm run test:smoke` | `@smoke` tests, Chromium |
| `npm run test:regression` | `@regression` tests, all browsers |
| `npm run test:chromium` | All tests, Chromium only |
| `npm run test:headed` / `test:ui` / `test:debug` | Watch or step through tests |
| `npm run codegen -- <url>` | Record actions and capture locators |
| `npm run report` | Open the last HTML report |
| `npm run check` | Type check and lint |

## Structure

```
src/
  config/env.ts        loads .env / .env.<ENV>, exposes settings
  pages/               page objects (BasePage + one class per screen)
  fixtures/index.ts    custom `test` that injects page objects
  utils/               data generators and helpers
test-data/             test accounts and static data
tests/
  auth.setup.ts        logs in once, saves session to playwright/.auth/
  auth/                login tests (run logged out)
  <module>/            one folder per HRopal module
```

## How tests work

- **Login once.** The `setup` project logs in and saves the session. Every browser project starts from that saved session, so tests begin already logged in.
- **Logged-out tests.** Add `test.use(loggedOut)` inside the `describe` block (see `tests/auth/login.spec.ts`).
- **Import from `@fixtures`, not `@playwright/test`.** That gives you the page objects as test arguments:

  ```ts
  import { test, expect } from '@fixtures';

  test('something', { tag: '@regression' }, async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });
  ```

## Adding a new page

1. Create `src/pages/LeavePage.ts` that extends `BasePage`. Set `path` and the locators, and override `waitForLoaded()`.
2. Export it from `src/pages/index.ts`.
3. Register it in `src/fixtures/index.ts` (add it to the `Pages` type and to `extend`).
4. Write specs in `tests/leave/` and tag them `@smoke` and/or `@regression`.

## Conventions

- Prefer `getByRole`, `getByLabel` and `getByTestId` locators over CSS or XPath.
- Keep assertions about page state in page objects (`expectLoaded`, `waitForLoaded`) and assertions about business rules in specs.
- Generate unique data with `@utils` (`uniqueId`, `uniqueEmail`) so test runs don't collide.
- Never commit credentials. Use `.env` locally and repository secrets in CI (`BASE_URL`, `HROPAL_USERNAME`, `HROPAL_PASSWORD`).
