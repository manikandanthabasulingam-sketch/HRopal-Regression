import { test as base } from '@playwright/test';
import { LoginPage, DashboardPage } from '@pages';

/**
 * Page objects injected into every test:
 *   test('x', async ({ loginPage, dashboardPage }) => { ... })
 * Register each new page object here.
 */
type Pages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
});

export { expect } from '@playwright/test';

/** Use inside a describe block to run its tests logged out. */
export const loggedOut = { storageState: { cookies: [], origins: [] } };
