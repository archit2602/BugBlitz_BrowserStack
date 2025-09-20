// pages/OrdersPage.js
// XPath-only POM for orders page validations
const { expect } = require('@playwright/test');

class OrdersPage {
  constructor(page) {
    this.page = page;
    this.X = {
      ordersLink: `//a[normalize-space(.)='Orders']`,
      ordersContainer: "//*[contains(@class,'order') or contains(., 'Order')]",
      logout: `//*[self::a or self::button][normalize-space(.)='Logout']`
    };
  }

  async openOrders() {
    await this.page.locator(this.X.ordersLink).click();
  }

  async expectOrdersVisible() {
    await expect(this.page).toHaveURL(/.*\/orders/i);
    await expect(this.page.locator(this.X.ordersContainer).first()).toBeVisible();
  }

  async logoutIfVisible() {
    const logout = this.page.locator(this.X.logout).first();
    if (await logout.count()) {
      await logout.click();
    }
  }
}

module.exports = { OrdersPage };
