const { setHeadlessWhen } = require("@codeceptjs/configure");
const { OpenAI } = require("openai");

setHeadlessWhen(process.env.HEADLESS);

exports.config = {
  tests: "./*_test.js",
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "http://localhost:5173",
      show: true
    }
  },
  include: {
    I: "./steps_file.js"
  },
  plugins: {
    screenshotOnFail: { enabled: true },
    retryFailedStep: { enabled: true },
    tryTo: { enabled: true },
    pauseOnFail: {},
    htmlReporter: { enabled: true }
  },
  ai: {
    request: async (messages) => {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages
      });
      return completion?.choices[0]?.message?.content;
    }
  },
  name: "Date-Time-Checker-SWT301"
};
