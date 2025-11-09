
Feature("ai");

Scenario("test something", ({ I }) => {
  I.amOnPage("http://localhost:5173/");
  pause();
});


// Feature('Date-Time Checker – three basic checks');

// const { I } = inject();

// const url = 'http://localhost:5173/';

// Scenario('1. Happy path – 15 6 2025 should be accepted', ({ I }) => {
//     I.amOnPage(url);
//     I.fillField('#da', '15');
//     I.fillField('#month', '6');
//     I.fillField('#year', '2025');
//     I.click('Check');
//     I.see('Valid');          // adjust to the real feedback text if different
// });

// Scenario('2. Clear button should wipe all inputs', ({ I }) => {
//     I.amOnPage(url);
//     I.fillField('#day', '25');
//     I.fillField('#month', '12');
//     I.fillField('#year', '1999');
//     I.click('Clear');
//     I.seeInField('#day', '');
//     I.seeInField('#month', '');
//     I.seeInField('#year', '');
// });
