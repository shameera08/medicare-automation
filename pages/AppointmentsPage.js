const { BaseClass } = require('../base/BaseClass');

class AppointmentsPage extends BaseClass {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My appointments' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel appointment' });
  }

  async cancelFirstAppointment() {
    this.page.once('dialog', dialog => dialog.accept());
    await this.cancelButton.first().click();
  }
}

module.exports = { AppointmentsPage };
