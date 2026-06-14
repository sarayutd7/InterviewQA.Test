const { Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { ConfirmationPage } = require('../../pages/ConfirmationPage');

Then('the order confirmation message should be displayed', async function () {
  this.confirmationPage = new ConfirmationPage(this.page);
  await expect(this.confirmationPage.message).toBeVisible();
  await expect(this.confirmationPage.message).toContainText('Congrats! Your order of');
});

Then('the confirmation message should display the address as {string}', async function (expectedAddress) {
  if (!this.confirmationPage) this.confirmationPage = new ConfirmationPage(this.page);
  const text = await this.confirmationPage.getMessageText();
  expect(text).toContain(`shipped to ${expectedAddress}`);
});
