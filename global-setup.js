// global-setup.js
// Creates an authenticated storage state (auth.json) before the test run
const { chromium } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');

module.exports = async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const login = new LoginPage(page);
  await login.goto();
  await login.clickSignIn();
  await login.login('demouser', 'testingisfun99');
  await login.verifyLoginSuccess();

  await context.storageState({ path: 'auth.json' });
  await browser.close();
};
