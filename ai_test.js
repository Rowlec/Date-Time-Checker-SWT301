Feature("ai");

Scenario("test something", async ({ I }) => {
  I.amOnPage("http://localhost:5173/"); // link web của bạn
  pause(); // để AI REPL bật lên
});