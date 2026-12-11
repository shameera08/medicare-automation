const { BaseClass } = require('../base/BaseClass');

class BookingPage extends BaseClass {
  constructor(page) {
    super(page);
    this.bookSlotButton = page.getByTestId('book-slot');
    this.nameInput = page.getByTestId('patient-name');
    this.ageInput = page.getByTestId('patient-age');
    this.femaleRadio = page.getByTestId('gender-female');
    this.mobileInput = page.getByTestId('patient-mobile');
    this.emailInput = page.getByTestId('patient-email');
    this.visitTypeDropdown = page.getByTestId('visit-type');
    this.symptomsInput = page.getByTestId('symptoms');
    this.payAtHospital = page.getByTestId('pay-hospital');
    this.consentCheckbox = page.getByTestId('consent');
    this.confirmButton = page.getByTestId('confirm-appointment');
    this.viewAppointmentsButton = page.getByTestId('view-appointments');
  }

  async selectSlot(dateIndex) {
    await this.page.getByTestId(`date-${dateIndex}`).click();
    await this.page.locator('[data-testid^="slot-"]:not([disabled])').first().click();
    await this.bookSlotButton.click();
  }

  async fillPatientDetails(patient) {
    await this.nameInput.fill(patient.name);
    await this.ageInput.fill(patient.age);
    await this.femaleRadio.check();
    await this.mobileInput.fill(patient.mobile);
    await this.emailInput.fill(patient.email);
    await this.visitTypeDropdown.selectOption(patient.visitType);
    await this.symptomsInput.fill(patient.symptoms);
    await this.payAtHospital.check();
  }

  async confirmBooking() {
    await this.consentCheckbox.check();
    await this.confirmButton.click();
  }

  async goToAppointments() {
    await this.viewAppointmentsButton.click();
  }
}

module.exports = { BookingPage };