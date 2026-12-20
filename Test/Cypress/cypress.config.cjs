// Copyright (c)  MageLens

const { defineConfig } = require('cypress');
const { prepare } = require('./fixtures.cjs');

module.exports = defineConfig({
    video: false,
    viewportWidth: 1100,
    viewportHeight: 900,
    defaultCommandTimeout: 15000,
    e2e: {
        baseUrl: process.env.MARKO_BASE_URL,
        specPattern: '**/*.cy.js',
        supportFile: false,
        setupNodeEvents (on) {
            on('task', { prepareAdmin: prepare });
        }
    }
});
