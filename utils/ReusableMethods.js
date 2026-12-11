class ReusableMethods {
  constructor(page) {
    this.page = page;
  }

  async click(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async type(locator, value) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  async selectDropdown(locator, value) {
    await locator.selectOption(value);
  }

  async check(locator) {
    await locator.check();
  }

  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }
}

module.exports = { ReusableMethods };