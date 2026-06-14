class ConfirmationPage {
  constructor(page) {
    this.page = page;
    this.message = page.locator('#message');
  }

  async getMessageText() {
    return this.message.innerText();
  }
}

module.exports = { ConfirmationPage };
