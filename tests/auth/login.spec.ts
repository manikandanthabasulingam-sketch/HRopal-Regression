import { test, expect, loggedOut } from '@fixtures';
import { hasBaseURL, hasCredentials } from '../../src/config/env';
import { users } from '../../test-data/users';

test.describe('Login', { tag: '@auth' }, () => {
  test.use(loggedOut);
  test.skip(!hasBaseURL, 'BASE_URL is not set (see .env.example)');

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('login page loads', { tag: '@smoke' }, async ({ loginPage }) => {
    await loginPage.expectLoaded();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
    await expect(loginPage.rememberMe).not.toBeChecked();
  });

  test('Sign In is disabled until username and password are entered', { tag: '@regression' }, async ({ loginPage }) => {
    await expect(loginPage.signInButton).toBeDisabled();
    await loginPage.usernameInput.fill('someone');
    await expect(loginPage.signInButton).toBeDisabled();
    await loginPage.passwordInput.fill('something');
    await expect(loginPage.signInButton).toBeEnabled();
  });

  test('password visibility can be toggled', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.passwordInput.fill('secret');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.passwordToggle.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await loginPage.passwordToggle.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('remember me can be ticked', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.rememberMe.check();
    await expect(loginPage.rememberMe).toBeChecked();
  });

  test('invalid credentials show an error', { tag: '@regression' }, async ({ loginPage, page }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await expect(loginPage.fieldError).toHaveText('Username and/or password is incorrect.');
    await expect(loginPage.errorToast).toContainText('Invalid username or password');
    await expect(page).toHaveURL(/\/login/);
  });

  test('forgot password link opens the reset page', { tag: '@regression' }, async ({ loginPage, page }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgetpassword/);
  });

  test('valid credentials log the user in', { tag: ['@smoke', '@regression'] }, async ({ loginPage, dashboardPage, page }) => {
    test.skip(!hasCredentials, 'HROPAL_USERNAME / HROPAL_PASSWORD not set');
    await loginPage.login(users.default.username, users.default.password);
    await expect(page).not.toHaveURL(/\/login/);
    await dashboardPage.waitForLoaded();
  });
});
