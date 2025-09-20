// utils/loginUtils.js
// XPath-only login helpers for reuse in tests
const { expect } = require('@playwright/test');

const BASE_URL = 'https://testathon.live/';

// XPaths
const X = {
  signIn: "//a[normalize-space(.)='Sign In']",
  usernameContainer: "//div[@id='username']",
  passwordContainer: "//div[@id='password']",
  listbox: "//*[@role='listbox']",
  optionByText: (txt) => `//*[@role='option' and normalize-space(.)=${literal(txt)}]`,
  loginBtn: "//*[@id='login-btn']"
};

function literal(s) {
  if (s.includes("'") && s.includes('"')) {
    const parts = s.split("'").map(p => `'${p}'`);
    return `concat(${parts.join(", '\'', ")})`;
  }
  if (s.includes("'")) return `"${s}"`;
  return `'${s}'`;
}

async function gotoBase(page) {
  await page.goto(BASE_URL);
}

async function clickSignIn(page) {
  await page.locator(X.signIn).click();
}

async function loginWith(page, username, password) {
  // Select username from dropdown
  await page.locator(X.usernameContainer).click();
  await page.locator(X.listbox).first().waitFor({ state: 'visible' });
  await page.locator(X.optionByText(username)).click();

  // Select password from dropdown
  await page.locator(X.passwordContainer).click();
  await page.locator(X.listbox).first().waitFor({ state: 'visible' });
  await page.locator(X.optionByText(password)).click();

  // Submit
  await page.locator(X.loginBtn).click();
}

async function verifyLoggedIn(page) {
  // Some users land on /signin (without ?signin=true). Accept both.
  await expect(page).toHaveURL(/testathon\.live\/(signin|\?signin=true)/);
}

module.exports = { gotoBase, clickSignIn, loginWith, verifyLoggedIn, BASE_URL };
