class CartPage {
  constructor(page) {
    this.page = page;
    this.shopItems = page.locator('.shop-items .shop-item');
    this.cartRows = page.locator('.cart-items .cart-row');
    this.cartTotal = page.locator('.cart-total-price');
    this.checkoutBtn = page.locator('.btn-purchase');
  }

  async waitForProducts() {
    await this.page.waitForSelector('#shop-items-loading', { state: 'detached' });
    await this.page.waitForSelector('.shop-items .shop-item');
  }

  async addProductToCart(index) {
    await this.shopItems.nth(index).locator('.shop-item-button').click();
  }

  async setQuantity(index, quantity) {
    const input = this.cartRows.nth(index).locator('.cart-quantity-input');
    await input.fill(String(quantity));
    await input.dispatchEvent('change');
  }

  async getCartRow(index) {
    const row = this.cartRows.nth(index);
    const title = await row.locator('.cart-item-title').innerText();
    const price = await row.locator('.cart-price').innerText();
    const quantity = await row.locator('.cart-quantity-input').inputValue();
    return { title, price: parseFloat(price.replace('$', '')), quantity: parseFloat(quantity) };
  }

  async getCartRowsCount() {
    return this.cartRows.count();
  }

  async getTotal() {
    const text = await this.cartTotal.innerText();
    return parseFloat(text.replace('$', ''));
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };
