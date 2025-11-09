const { heal, ai } = require('codeceptjs')

// DEBUG: print presence of heal and ai helpers
console.log('DEBUG: heal available?', !!heal)
console.log('DEBUG: ai available?', !!ai)

heal.addRecipe('ai', {
  priority: 10,
  prepare: {
    html: ({ I }) => I.grabHTMLFrom('body'),
  },
  suggest: true,
  steps: ['click', 'fillField', 'appendField', 'selectOption', 'attachFile', 'checkOption', 'uncheckOption', 'doubleClick'],
  fn: async args => {
    return ai.healFailedStep(args)
  },
})

heal.addRecipe('clickAndType', {
  priority: 1,
  steps: ['fillField', 'appendField'],
  fn: async ({ step }) => {
    const locator = step.args[0]
    const text = step.args[1]

    return ({ I }) => {
      I.click(locator)
      I.wait(1) // to open modal or something
      I.type(text)
    }
  },
})

// DEBUG: log registered recipes if heal exposes them
try {
  if (heal && typeof heal.getRecipes === 'function') {
    console.log('DEBUG: registered heal recipes:', heal.getRecipes().map(r => r.name))
  }
} catch (e) {
  console.log('DEBUG: could not enumerate heal recipes', e && e.message)
}
