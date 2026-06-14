class ShippingPage {
  constructor(page) {
    this.page = page;
    this.form = page.locator('#shipping-address');
    this.phoneInput = page.locator('#phone');
    this.streetInput = page.locator('input[name="street"]');
    this.cityInput = page.locator('input[name="city"]');
    this.countrySelect = page.locator('#countries_dropdown_menu');
    this.submitBtn = page.locator('#submitOrderBtn');
  }

  async fill({ phone, street, city, country }) {
    if (phone) await this.phoneInput.fill(phone);
    if (street) await this.streetInput.fill(street);
    if (city) await this.cityInput.fill(city);
    if (country) await this.countrySelect.selectOption({ label: country });
  }

  async submit() {
    await this.submitBtn.click();
  }
}

module.exports = { ShippingPage };
