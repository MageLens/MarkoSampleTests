// Copyright (c)  MageLens

const { test } = require('@playwright/test');
const { prepare: admin } = require('./fixtures.cjs');
const { seeLogin, signIn } = require('./helpers/admin/sign-in');
const { filterDrafts, seeDashboard, seeNavigation, seeNoticeOnce } = require('./helpers/admin/dashboard');

test.describe('Marko Admin Panel', () => {
    test('redirects a guest from the dashboard to sign-in', async ({ page }) => {
        const data = admin('guest');

        await page.goto(data.paths.dashboard);
        await seeLogin(page, data);
    });

    test('shows only permitted navigation to an editor', async ({ page }) => {
        const data = admin('navigation');

        await signIn(page, data);
        await seeDashboard(page, data);
        await seeNavigation(page, data);
    });

    test('shows an escaped sign-in notice only once', async ({ page }) => {
        const data = admin('notice');

        await signIn(page, data);
        await seeDashboard(page, data);
        await seeNoticeOnce(page, data);
    });

    test('filters article drafts on the dashboard', async ({ page }) => {
        const data = admin('drafts');

        await signIn(page, data);
        await seeDashboard(page, data);
        await filterDrafts(page, data);
    });
});
