const { defineConfig } = require('cypress')

const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')

const {
  addCucumberPreprocessorPlugin,
} = require('@badeball/cypress-cucumber-preprocessor')

const {
  createEsbuildPlugin,
} = require('@badeball/cypress-cucumber-preprocessor/esbuild')

const devConfig = require('./cypress/config/dev.json')

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config)

  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  )

  config.env = {
    ...config.env,
    ...devConfig.env,
  }

  return config
}

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/features/**/*.feature',
    setupNodeEvents,
  },
  
})