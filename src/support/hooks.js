const { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

setDefaultTimeout(60 * 1000);

let browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
});

AfterAll(async function () {
  await browser.close();
});

Before({ tags: '@ui' }, async function () {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After({ tags: '@ui' }, async function (scenario) {
  if (scenario.result.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
});
