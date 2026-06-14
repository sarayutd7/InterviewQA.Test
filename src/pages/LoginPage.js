const URL = 'https://qa-practice.razvanvancea.ro/auth_ecommerce.html';

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitBtn = page.locator('#submitLoginBtn');
    this.message = page.locator('#message');
    this.cartSection = page.locator('#prooood');
  }

  async open() {
    await this.page.goto(URL);
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }
}

module.exports = { LoginPage, URL };
