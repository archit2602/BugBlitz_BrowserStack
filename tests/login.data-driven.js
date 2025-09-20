// tests/login.data-driven.spec.js
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const users = [
  'demouser',
  'image_not_loading_user',
  'existing_orders_user',
  'fav_user'
];
const password = 'testingisfun99';

for (const username of users) {
  test(`Login test for user: ${username}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.clickSignIn();
    await login.login(username, password);
    await login.verifyLoginSuccess();
  });
}
