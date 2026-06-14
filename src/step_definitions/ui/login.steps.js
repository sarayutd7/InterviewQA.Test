const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

Given('I navigate to the Login - Shop page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

When('I login with email {string} and password {string}', async function (email, password) {
  if (!this.loginPage) this.loginPage = new LoginPage(this.page);
  await this.loginPage.login(email, password);
});

Then('I should be logged in and see the shopping cart', async function () {
  await expect(this.page.locator('#prooood')).toBeVisible();
});

Then('I should see an error message {string}', async function (expectedMessage) {
  const message = this.page.locator('#message').first();
  await expect(message).toBeVisible();
  await expect(message).toHaveClass(/alert-danger/);
  await expect(message).toContainText(expectedMessage);
});
