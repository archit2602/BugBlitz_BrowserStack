// pages/CheckoutPage.js
// XPath-only POM for checkout/shipping and confirmation
const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.X = {
      inputByLabel: (label) => `//label[normalize-space(.)='${label}']/following::input[1]`,
      submitBtn: `//button[normalize-space(.)='Submit']`,
      successMsg: `//*[contains(normalize-space(.), 'Your Order has been successfully placed')]`,
      downloadReceipt: `//*[self::a or self::button][contains(normalize-space(.), 'Download') or contains(normalize-space(.), 'Receipt')]`,
      ordersLink: `//a[normalize-space(.)='Orders']`
    };
  }

  async fillShippingDetails(details) {
    for (const [label, value] of Object.entries(details)) {
      const input = this.page.locator(this.X.inputByLabel(label)).first();
      await input.fill('');
      await input.type(value);
    }
  }

  async submitOrder() {
    await this.page.locator(this.X.submitBtn).click();
  }

  async expectSuccessAndDownload() {
    await expect(this.page.locator(this.X.successMsg)).toBeVisible();
    const receipt = this.page.locator(this.X.downloadReceipt).first();
    if (await receipt.count()) {
      await receipt.click();
    }
  }

  async goToOrders() {
    await this.page.locator(this.X.ordersLink).click();
  }
}

module.exports = { CheckoutPage };
