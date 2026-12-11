const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { DoctorsPage } = require('../pages/DoctorsPage');
const { BookingPage } = require('../pages/BookingPage');
const { AppointmentsPage } = require('../pages/AppointmentsPage');
const { ReusableMethods } = require('../utils/ReusableMethods');
const { TestData } = require('../testdata/TestData');

test.use({ launchOptions: { slowMo: 1000 } });

test('MediCare book appointment end to end', async ({ page }) => {
  test.setTimeout(120000);

  const home = new HomePage(page);
  const doctors = new DoctorsPage(page);
  const booking = new BookingPage(page);
  const appointments = new AppointmentsPage(page);
  const utils = new ReusableMethods(page);

  // Page 1: Home
  await home.navigate(TestData.url);
  await home.searchDoctor(TestData.search.speciality, TestData.search.branch);
  await expect(page).toHaveURL(/doctors\.html/);
  await utils.takeScreenshot('1_doctors_list');

  // Page 2: Find a Doctor
  await doctors.openSlots();

  // Page 3: Booking
  await booking.selectSlot(TestData.slot.dateIndex);
  await booking.fillPatientDetails(TestData.patient);
  await utils.takeScreenshot('2_patient_form');
  await booking.confirmBooking();
  await booking.goToAppointments();

  // Page 4: My Appointments
  await expect(page).toHaveURL(/appointments\.html/);
  await expect(appointments.heading).toBeVisible();
  await expect(page.getByText(TestData.expected.doctorName)).toBeVisible();
  await expect(page.getByText(TestData.expected.patientText)).toBeVisible();
  await utils.takeScreenshot('3_my_appointments');

  console.log('Page Title:', await appointments.getTitle());
  console.log('MediCare booking test completed');
});