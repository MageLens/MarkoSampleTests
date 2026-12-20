// Copyright (c)  MageLens

const { expect } = require('@playwright/test');

async function seeLogin (page, { origin, paths }) {
    await expect(page).toHaveURL(origin + paths.login);
    await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
    await expect(page.getByLabel('Email')).toBeEditable();
    await expect(page.getByLabel('Password')).toHaveAttribute('type', 'password');
    await expect(page.locator('form')).toHaveAttribute('action', paths.login);
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeEnabled();
    await expect(page.getByRole('alert')).toHaveCount(0);
}

async function signIn (page, data) {
    await page.goto(data.paths.login);
    await seeLogin(page, data);
    await page.getByLabel('Email').fill(data.editor.email);
    await page.getByLabel('Password').fill(data.editor.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
}

module.exports = { seeLogin, signIn };
