import fs from 'node:fs';
import path from 'node:path';
import { test } from '@fixtures';
import { hasCredentials } from '../../src/config/env';

const sessionFile = path.resolve(__dirname, '../../playwright/.auth/session.json');

test.describe('Dashboard', { tag: '@dashboard' }, () => {
  test.skip(!hasCredentials, 'Needs BASE_URL and credentials');

  test('dashboard loads for a logged-in user', { tag: ['@smoke', '@regression'] }, async ({ page, dashboardPage }) => {
    const sessionState = JSON.parse(fs.readFileSync(sessionFile, 'utf-8'));

    await page.addInitScript(({ origin, entries }) => {
      if (window.location.origin === origin) {
        for (const [key, value] of Object.entries(entries)) {
          if (typeof value === 'string') {
            sessionStorage.setItem(key, value);
          }
        }
      }
    }, sessionState);

    await dashboardPage.goto();
    await dashboardPage.expectUrl();
  });
});
