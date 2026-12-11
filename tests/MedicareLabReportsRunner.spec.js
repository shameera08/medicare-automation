const { test, expect } = require('@playwright/test');
const { LabReportsPage } = require('../pages/LabReportsPage');

test('MediCare lab reports filter and download', async ({ page }) => {
  const reports = new LabReportsPage(page);

  await reports.open();
  await expect(reports.heading).toBeVisible();

  await reports.filterByType('Pathology');
  const count = await reports.rows.count();
  for (let i = 0; i < count; i++) {
    await expect(reports.rows.nth(i)).toContainText('Pathology');
  }

  await reports.sortByReportId();

  const download = await reports.downloadFirstReport();
  console.log('Downloaded file:', download.suggestedFilename());
  expect(download.suggestedFilename()).toBeTruthy();

  console.log('MediCare lab reports test completed');
});
