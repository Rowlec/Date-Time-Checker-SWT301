// Feature('Date Time Checker – basic validation');

// const { I } = inject();

// const day = '#day';
// const month = '#month';
// const year = '#year';
// const check = locate('button').withText('Check');
// const clear = locate('button').withText('Clear');
// const close = 'button.btn-close';

// Scenario('Valid date 31/12/2023 → should pass', ({ I }) => {
//     I.amOnPage('http://localhost:5173/');                  // open the page
//     I.fillField(day, '31');
//     I.fillField(month, '12');
//     I.fillField(year, '2023');
//     I.click(check);
//     I.dontSee('Invalid');             // crude positive assertion
// });

// Scenario('Invalid day 32/12/2023 → should fail', ({ I }) => {
//     I.amOnPage('http://localhost:5173/');
//     I.fillField(day, '32');
//     I.fillField(month, '12');
//     I.fillField(year, '2023');
//     I.click(check);
//     I.see('Invalid');                 // expect an error message
// });

// Scenario('Clear button resets fields', ({ I }) => {
//     I.amOnPage('http://localhost:5173/');
//     I.fillField(day, '15');
//     I.fillField(month, '6');
//     I.fillField(year, '1999');
//     I.click(clear);
//     I.seeInField(day, '');
//     I.seeInField(month, '');
//     I.seeInField(year, '');
// });