// Copyright (c)  MageLens

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: '.',
    workers: 1,
    timeout: 60000,
    expect: { timeout: 15000 },
    use: {
        baseURL: process.env.MARKO_BASE_URL,
        viewport: { width: 1100, height: 900 },
        ...(process.env.CHROME_FOR_TESTING && { launchOptions: { executablePath: process.env.CHROME_FOR_TESTING } })
    }
});
