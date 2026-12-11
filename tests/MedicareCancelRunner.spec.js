const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { DoctorsPage } = require('../pages/DoctorsPage');
const { BookingPage } = require('../pages/BookingPage');
const { AppointmentsPage } = require('../pages/AppointmentsPage');
const { TestData } = require('../testdata/TestData');

test('MediCare cancel appointment', async ({ page }) => {
  test.setTimeout(120000);

  const home = new HomePage(page);
  const doctors = new DoctorsPage(page);
  const booking = new BookingPage(page);
  const appointments = new AppointmentsPage(page);

  await home.navigate(TestData.url);
  await home.searchDoctor(TestData.search.speciality, TestData.search.branch);
  await doctors.openSlots();
  await booking.selectSlot(TestData.slot.dateIndex);
  await booking.fillPatientDetails(TestData.patient);
  await booking.confirmBooking();
  await booking.goToAppointments();

  await expect(appointments.cancelButton).toHaveCount(1);
  await appointments.cancelFirstAppointment();
  await expect(appointments.cancelButton).toHaveCount(0);

  console.log('MediCare cancel appointment test completed');
});
