const { setHeadlessWhen, setCommonPlugins } = require("@codeceptjs/configure");
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
require("dotenv").config();
require("./heal");
exports.config = {
  tests: "./*_test.js",
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "http://localhost:5173/",
      show: true,
    },
    AI: {},
  },
  include: {
    I: "./steps_file.js",
  },
  plugins: {
    // enable heal plugin so registered recipes are used when a step fails
    heal: { enabled: true },
  },
  ai: {
    request: async messages => {
      const Groq = require('groq-sdk')

      // DEBUG: print GROQ_API_KEY at runtime to ensure dotenv was loaded
      // console.log('DEBUG: GROQ_API_KEY length:', (process.env['GROQ_API_KEY'] || '').length)

      const client = new Groq({
        apiKey: process.env['GROQ_API_KEY'], // This is the default and can be omitted
      })

      const chatCompletion = await client.chat.completions.create({
        messages,
        model: 'moonshotai/kimi-k2-instruct',
      })
      return chatCompletion.choices[0]?.message?.content || ''
    }
  },
  name: "SWT",
};
