// DateTimeCheckerPage.js
const {
  I
} = inject();

module.exports = {

  /* ---------- Locators (preferred order: text → label → CSS id → CSS class) ---------- */
  title: locate('h1').withText('Date Time Checker'),
  closeBtn: locate('button').withText('X'),
  dayLabel: locate('label').withAttr({
    for: 'day'
  }),
  dayInput: '#day',
  monthLabel: locate('label').withAttr({
    for: 'month'
  }),
  monthInput: '#month',
  yearLabel: locate('label').withAttr({
    for: 'year'
  }),
  yearInput: '#year',
  clearBtn: locate('button').withText('Clear'),
  checkBtn: locate('button').withText('Check'),

  /* ---------- Page interactions ---------- */
  fillDate({
    day,
    month,
    year
  }) {
    I.fillField(this.dayInput, day);
    I.fillField(this.monthInput, month);
    I.fillField(this.yearInput, year);
  },

  checkDate() {
    I.click(this.checkBtn);
  },

  clearForm() {
    I.click(this.clearBtn);
  },

  closePage() {
    I.click(this.closeBtn);
  }
};