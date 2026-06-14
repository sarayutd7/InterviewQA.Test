const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { CartPage } = require('../../pages/CartPage');

Given('the product list has finished loading', async function () {
  this.cartPage = new CartPage(this.page);
  await this.cartPage.waitForProducts();
});

async function addProductToCart(position, quantity) {
  if (!this.cartPage) this.cartPage = new CartPage(this.page);
  const index = position - 1;
  await this.cartPage.addProductToCart(index);
  await this.cartPage.setQuantity(index, quantity);
}

When('I add the {int}st product to the cart with quantity {int}', addProductToCart);
When('I add the {int}nd product to the cart with quantity {int}', addProductToCart);
When('I add the {int}rd product to the cart with quantity {int}', addProductToCart);
When('I add the {int}th product to the cart with quantity {int}', addProductToCart);

Then('the cart total should equal the sum of price multiplied by quantity for each item', async function () {
  const rowsCount = await this.cartPage.getCartRowsCount();
  let expectedTotal = 0;
  for (let i = 0; i < rowsCount; i++) {
    const row = await this.cartPage.getCartRow(i);
    expectedTotal += row.price * row.quantity;
  }
  expectedTotal = Math.round(expectedTotal * 100) / 100;

  const actualTotal = await this.cartPage.getTotal();
  expect(actualTotal).toBeCloseTo(expectedTotal, 2);
});

When('I click the {string} button', async function (buttonText) {
  if (buttonText === 'PROCEED TO CHECKOUT') {
    if (!this.cartPage) this.cartPage = new CartPage(this.page);
    await this.cartPage.proceedToCheckout();
  } else if (buttonText === 'Submit Order') {
    const { ShippingPage } = require('../../pages/ShippingPage');
    if (!this.shippingPage) this.shippingPage = new ShippingPage(this.page);
    await this.shippingPage.submit();
  } else {
    throw new Error(`Unknown button: ${buttonText}`);
  }
});

Then('the shipping details form should be displayed', async function () {
  await expect(this.page.locator('#shipping-address')).toBeVisible();
});
