import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Shared behaviour for every HRopal page.
 * Put things that appear on all pages (header, side menu, toasts, loaders) here.
 */
export abstract class BasePage {
  /** Relative path of this page, e.g. '/dashboard'. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async goto() {
    await this.page.goto(this.path);
    await this.waitForLoaded();
  }

  /** Override to wait for an element that proves the page is ready. */
  async waitForLoaded() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectUrl() {
    await expect(this.page).toHaveURL(new RegExp(this.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }

  // ---- Common UI elements (adjust locators to the real app) ----

  /** App-wide toast notification (top-right). Not an ARIA alert, so located by class. */
  get toast(): Locator {
    return this.page.locator('.toast');
  }

  get errorToast(): Locator {
    return this.page.locator('.toast.error');
  }

  get userMenu(): Locator {
    // TODO: point at the real avatar / profile menu button
    return this.page.getByRole('button', { name: /profile|account|user menu/i });
  }

  async expectToast(text: string | RegExp) {
    await expect(this.toast).toContainText(text);
  }

  /** Navigate using the side menu, e.g. navigateTo('Leave'). */
  async navigateTo(menuItem: string) {
    // TODO: scope to the real navigation container if names clash
    await this.page.getByRole('navigation').getByRole('link', { name: menuItem }).click();
  }

  async logout() {
    await this.userMenu.click();
    await this.page.getByRole('menuitem', { name: /log ?out|sign ?out/i }).click();
  }
}
