# MediCare Automation – Playwright (JavaScript)

End-to-end test automation of the MediCare Hospital practice app by JS Testing Academy, built with Playwright and the Page Object Model.

**App:** https://jstestingacademy.co.in/qa-apps/medicare/index.html

## Demo Video


https://github.com/user-attachments/assets/30376a31-39a4-45c4-80c4-c61eca84c095



## Test Cases (3 tests · 5 pages)

| # | Test | Pages covered | What it verifies |
|---|------|---------------|------------------|
| 1 | Book appointment end to end | Home → Find a Doctor → Booking → My Appointments | Speciality and branch search, slot booking, patient form, doctor and patient details |
| 2 | Cancel appointment | Booking → My Appointments | Books an appointment, cancels it, cancel button disappears |
| 3 | Lab reports filter and download | Lab Reports | Pathology filter on every row, sort, report download |

## Project Structure

```
medicare-automation/
├── base/        BaseClass.js
├── pages/       HomePage, DoctorsPage, BookingPage, AppointmentsPage, LabReportsPage
├── utils/       ReusableMethods.js
├── testdata/    TestData.js
├── tests/       MedicareBookingRunner, MedicareCancelRunner, MedicareLabReportsRunner
├── screenshots/
└── playwright.config.js
```

## Framework Features

- Page Object Model with a shared BaseClass
- Reusable methods: click, type, dropdown, check, screenshot
- Test data kept in a separate file
- Picks the first free slot, so booked slots don't break the test
- Screenshots and an HTML report for every run

## Setup

```
npm install
npx playwright install
```

## Run

```
npx playwright test --project=chromium --headed --workers=1
npx playwright show-report
```

## Result

3 tests passed on Chromium.

## Tech Stack

Playwright · JavaScript · Node.js · Page Object Model
