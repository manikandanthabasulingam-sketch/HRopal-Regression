import { test as setup, expect } from '@fixtures';
import { AUTH_FILE, hasCredentials } from '../src/config/env';
import { users } from '../test-data/users';

/** Logs in once and saves the session; all other tests start already logged in. */
setup('authenticate', async ({ loginPage, dashboardPage, page }) => {
  setup.skip(!hasCredentials, 'BASE_URL / HROPAL_USERNAME / HROPAL_PASSWORD not set');

  await loginPage.goto();
  await loginPage.login(users.default.username, users.default.password);
  await dashboardPage.waitForLoaded();
  await expect(loginPage.signInButton).toBeHidden();

  await page.context().storageState({ path: AUTH_FILE });
});
