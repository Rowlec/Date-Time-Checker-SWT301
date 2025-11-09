const {
  I
} = inject();

module.exports = {

  // ---------- locators ----------
  title: locate('h1').withText('Date Time Checker'),
  closeBtn: locate('button').withText('X'),
  dayLbl: locate('label').withText('Day'),
  monthLbl: locate('label').withText('Month'),
  yearLbl: locate('label').withText('Year'),
  dayInput: '#day',
  monthInput: '#month',
  yearInput: '#year',
  clearBtn: locate('button').withText('Clear'),
  checkBtn: locate('button').withText('Check'),

  // ---------- methods ----------
  fillDate({
    day,
    month,
    year
  }) {
    I.fillField(this.dayInput, day);
    I.fillField(this.monthInput, month);
    I.fillField(this.yearInput, year);
  },

  clearForm() {
    I.click(this.clearBtn);
  },

  checkDate() {
    I.click(this.checkBtn);
  },

  closeApp() {
    I.click(this.closeBtn);
  }
};