const { BaseClass } = require('../base/BaseClass');

class LabReportsPage extends BaseClass {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Lab reports' });
    this.searchInput = page.getByTestId('report-search');
    this.typeFilter = page.getByTestId('report-type-filter');
    this.sortById = page.getByTestId('th-id');
    this.rows = page.locator('tbody tr');
    this.downloadButton = page.locator('tbody td:nth-child(7) .btn:not([disabled])').first();
  }

  async open() {
    await this.navigate('https://jstestingacademy.co.in/qa-apps/medicare/reports.html');
  }

  async filterByType(type) {
    await this.typeFilter.selectOption(type);
  }

  async sortByReportId() {
    await this.sortById.click();
  }

  async downloadFirstReport() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadButton.click();
    return await downloadPromise;
  }
}

module.exports = { LabReportsPage };
