// tests/order.e2e.spec.js
// End-to-end purchase flow using XPath-only POMs
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OrdersPage } = require('../pages/OrdersPage');

const USER = 'demouser';
const PASSWORD = 'testingisfun99';

// We'll manage our own context/page so we can login in beforeAll once and reuse.
let context;
let page;

test.beforeAll(async ({ browser }) => {
  context = await browser.newContext();
  page = await context.newPage();

  const login = new LoginPage(page);
  await login.goto();
  await login.clickSignIn();
  await login.login(USER, PASSWORD);
  await login.verifyLoginSuccess();
});

test.afterAll(async () => {
  await context?.close();
});

// Single E2E scenario as requested
test('E2E Order Flow - XPath POM', async () => {
  const home = new HomePage(page);
  const checkout = new CheckoutPage(page);
  const orders = new OrdersPage(page);

  // Step 02: Go to homepage and validate title
  await home.goto();
  await home.expectTitleContains('StackDemo');

  // Step 03–05: Already logged in via storage state

  // Step 06: Select vendor
  await home.selectVendor('Apple'); // change as needed

  // Step 07: Add product to cart
  await home.addFirstProductToCart();

  // Step 08: Increase quantity
  await home.increaseQuantity();

  // Step 09: Checkout
  await home.proceedToCheckout();

  // Step 10: Shipping details
  const shipping = {
    'First Name': 'John',
    'Last Name': 'Doe',
    'Address': '123 Market Street',
    'State/Province': 'CA',
    'Postal Code': '94105'
  };
  await checkout.fillShippingDetails(shipping);

  // Step 11: Submit
  await checkout.submitOrder();

  // Step 12: Validate success and download receipt
  await checkout.expectSuccessAndDownload();

  // Step 13: Orders page and verify
  await checkout.goToOrders();
  await orders.expectOrdersVisible();

  // Step 14: Logout
  await orders.logoutIfVisible();
});
