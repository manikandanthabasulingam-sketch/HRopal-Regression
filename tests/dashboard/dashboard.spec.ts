import { test } from '@fixtures';
import { hasCredentials } from '../../src/config/env';

/** Example of a test that starts already logged in (session from auth.setup.ts). */
test.describe('Dashboard', { tag: '@dashboard' }, () => {
  test.skip(!hasCredentials, 'Needs BASE_URL and credentials (see .env.example)');

  test('dashboard loads for a logged-in user', { tag: ['@smoke', '@regression'] }, async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await dashboardPage.expectUrl();
  });
});
