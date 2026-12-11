const { BaseClass } = require('../base/BaseClass');

class HomePage extends BaseClass {
  constructor(page) {
    super(page);
    this.specialityDropdown = page.getByTestId('quick-speciality');
    this.branchDropdown = page.getByTestId('quick-branch');
    this.findDoctorsButton = page.getByTestId('quick-search');
  }

  async open() {
    await this.navigate('https://jstestingacademy.co.in/qa-apps/medicare/index.html');
  }

  async searchDoctor(speciality, branch) {
    await this.specialityDropdown.selectOption(speciality);
    await this.branchDropdown.selectOption(branch);
    await this.findDoctorsButton.click();
  }
}

module.exports = { HomePage };
