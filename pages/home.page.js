class HomePage {
  constructor(page) {
    this.page = page;
  }

  async searchFlight() {

    await this.page.waitForLoadState('domcontentloaded');

    await this.closePopupIfPresent();

    // await this.selectFromCity('Johannesburg');
    // await this.selectToCity('Cape Town');
    // await this.selectDate();
    // await this.selectTravellers();
    await this.clickSearch();
  }

  async closePopupIfPresent() {
    try {
      const closeBtn = this.page.locator("//*[@class='logSprite icClose']");
      if (await closeBtn.isVisible({ timeout: 5000 })) {
        await closeBtn.click();
      }
    } catch (e) {}
  }

  async selectFromCity(city) {
    await this.page.locator('[for="fromCity"]').click();
    await this.page.locator('input[type="text"]').first().fill(city);
    await this.page.locator('li[role="option"]').first().click();

  }

  async selectToCity(city) {
    await this.page.locator('[for="toCity"]').click();
    await this.page.locator('input[type="text"]').nth(1).fill(city);
    await this.page.locator('li[role="option"]').first().click();
  }

  async selectDate() {
    await this.page.locator('[for="departure"]').click();
    await this.page.locator('.DayPicker-Day:not(.DayPicker-Day--disabled)').first().click();
  }

  async selectTravellers() {
    await this.page.locator('[for="travellers"]').click();

    // Increase adult
    await this.page.locator('//p[text()="Adults"]/../..//span[text()="+"]').click();

    // Add child
    await this.page.locator('//p[text()="Children"]/../..//span[text()="+"]').click();

    await this.page.locator('button:has-text("APPLY")').click();
  }

  async clickSearch() {
    await this.page.locator('button:has-text("SEARCH")').click();
  }
}

module.exports = HomePage;