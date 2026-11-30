import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HRopal login screen (/login).
 * Fields have no labels/ids, so they are located by placeholder.
 * "Sign In" stays disabled until both fields are filled.
 */
export class LoginPage extends BasePage {
  protected readonly path = '/login';

  readonly heading: Locator = this.page.getByRole('heading', { name: 'Sign in to HR Opal' });
  readonly usernameInput: Locator = this.page.getByPlaceholder('Enter Username');
  readonly passwordInput: Locator = this.page.getByPlaceholder('Enter Password');
  readonly passwordToggle: Locator = this.page.getByRole('button', { name: 'Toggle password visibility' });
  readonly rememberMe: Locator = this.page.locator('input#remember');
  readonly forgotPasswordLink: Locator = this.page.getByRole('link', { name: 'Forgot password?' });
  readonly signInButton: Locator = this.page.getByRole('button', { name: 'Sign In' });
  /** Inline message under the fields, e.g. "Username and/or password is incorrect." */
  readonly fieldError: Locator = this.page.locator('.field-error-msg');

  override async waitForLoaded() {
    await expect(this.usernameInput).toBeVisible();
  }

  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async login(username: string, password: string, { rememberMe = false } = {}) {
    await this.fillCredentials(username, password);
    if (rememberMe) await this.rememberMe.check();
    await this.signInButton.click();
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }
}
