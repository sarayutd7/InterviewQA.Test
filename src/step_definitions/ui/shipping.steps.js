const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { ShippingPage } = require('../../pages/ShippingPage');

When('I fill in the shipping details', async function (dataTable) {
  if (!this.shippingPage) this.shippingPage = new ShippingPage(this.page);
  const data = dataTable.rowsHash();
  await this.shippingPage.fill({
    phone: data.phone,
    street: data.street,
    city: data.city,
    country: data.country,
  });
});

Then('the shipping details form should remain displayed', async function () {
  await expect(this.shippingPage.form).toBeVisible();
});
