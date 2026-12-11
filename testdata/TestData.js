const TestData = {
  url: 'https://jstestingacademy.co.in/qa-apps/medicare/index.html',

  search: {
    speciality: 'Cardiology',
    branch: 'Chennai',
  },

  slot: {
    dateIndex: 3,
    time: '1100',
  },

  patient: {
    name: 'Abi',
    age: '35',
    mobile: '8072776889',
    email: 'abi@gmail.com',
    visitType: 'New consultation',
    symptoms: 'fever and vomiting',
  },

  expected: {
    doctorName: 'Dr. Vikram Shetty',
    patientText: /Patient: Abi/,
  },
};

module.exports = { TestData };