import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** HRopal landing page after login. Update path and locators to the real app. */
export class DashboardPage extends BasePage {
  // TODO: set to the real post-login path
  protected readonly path = '/dashboard';

  // TODO: point at an element that only exists once logged in
  readonly heading: Locator = this.page.getByRole('heading', { name: /dashboard/i });

  override async waitForLoaded() {
    await expect(this.page).toHaveURL(/dashboard/);
  }
}
