# MediCare Automation – Playwright (JavaScript)

End-to-end automation of the MediCare Hospital practice app by JS Testing Academy, using Playwright with Page Object Model.

**App:** https://jstestingacademy.co.in/qa-apps/medicare/index.html

## Flow Automated (4 Pages)
1. **Home** – Select speciality & branch, search doctors
2. **Find a Doctor** – Open doctor slots
3. **Booking** – Pick date & slot, fill patient form, confirm appointment
4. **My Appointments** – Verify doctor & patient details

## Project Structure
```
medicare-automation/
├── base/        BaseClass.js
├── pages/       HomePage, DoctorsPage, BookingPage, AppointmentsPage
├── utils/       ReusableMethods.js
├── testdata/    TestData.js
├── tests/       MedicareBookingRunner.spec.js
└── playwright.config.js
```

## Setup
```
npm install
npx playwright install
```

## Run
```
npx playwright test tests/MedicareBookingRunner.spec.js --project=chromium --headed
npx playwright show-report
```

## Tech Stack
Playwright · JavaScript · Node.js · Page Object Model