// pages/login.page.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    // Selectors
    this.signInButton = '//a[normalize-space(text())="Sign In"]';
    this.usernameContainer = '//div[@id="username"]';
    this.passwordContainer = '//div[@id="password"]';
    this.loginButton = '#login-btn';
  }

  async goto() {
    await this.page.goto('https://testathon.live/');
  }

  async clickSignIn() {
    await this.page.click(this.signInButton);
  }

  async login(username, password) {
    // Type username and press Enter
    await this.page.locator(this.usernameContainer).click();
    await this.page.keyboard.type(username);
    await this.page.keyboard.press('Enter');

    // Type password and press Enter
    await this.page.locator(this.passwordContainer).click();
    await this.page.keyboard.type(password);
    await this.page.keyboard.press('Enter');

    // Submit
    await this.page.locator(this.loginButton).click();
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(/testathon\.live\/(signin|\?signin=true)/);
  }
}

module.exports = { LoginPage };
