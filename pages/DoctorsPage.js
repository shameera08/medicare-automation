const { BaseClass } = require('../base/BaseClass');

class DoctorsPage extends BaseClass {
  constructor(page) {
    super(page);
    this.viewSlotsButton = page.getByTestId('card-book').first();
  }

  async openSlots() {
    await this.viewSlotsButton.click();
  }
}

module.exports = { DoctorsPage };