// pages/HomePage.js
// XPath-only POM for homepage interactions
const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.X = {
      signIn: "//a[normalize-space(.)='Sign In']",
      vendorTab: (name) => `//*[self::a or self::button][normalize-space(.)='${name}']`,
      addToCartFirst: "(//button[normalize-space(.)='Add to cart'])[1]",
      cartPlus: "//button[normalize-space(.)='+']",
      checkoutBtn: `//*[self::a or self::button][normalize-space(.)='Checkout' or @id='checkout']`,
      title: '//title'
    };
  }

  async goto() {
    await this.page.goto('https://testathon.live/');
  }

  async expectTitleContains(text = 'StackDemo') {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  async openSignIn() {
    await this.page.locator(this.X.signIn).click();
  }

  async selectVendor(vendorName = 'Apple') {
    const vendor = this.page.locator(this.X.vendorTab(vendorName)).first();
    if (await vendor.count()) {
      await vendor.click();
    }
  }

  async addFirstProductToCart() {
    const addBtn = this.page.locator(this.X.addToCartFirst);
    await expect(addBtn).toBeVisible();
    await addBtn.click();
  }

  async increaseQuantity() {
    const plus = this.page.locator(this.X.cartPlus).first();
    if (await plus.count()) {
      await plus.click();
    }
  }

  async proceedToCheckout() {
    const checkout = this.page.locator(this.X.checkoutBtn).first();
    await expect(checkout).toBeVisible();
    await checkout.click();
  }
}

module.exports = { HomePage };
