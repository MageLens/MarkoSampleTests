// Copyright (c)  MageLens

const { expect } = require('@playwright/test');

async function seeDashboard (page, { origin, paths }) {
    await expect(page).toHaveURL(origin + paths.dashboard);
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
}

async function seeNavigation (page, { paths, section, visible, hidden }) {
    await expect(page.getByRole('main').getByRole('listitem')).toHaveText([section]);
    const menu = page.getByRole('navigation', { name: 'Admin navigation' });
    await expect(menu.getByRole('link', { name: visible })).toHaveAttribute('href', paths.dashboard);
    await expect(menu.getByRole('link', { name: hidden })).toHaveCount(0);
}

async function seeNoticeOnce (page, data) {
    await expect(page.getByRole('alert')).toHaveText([data.notice]);
    await page.reload();
    await seeDashboard(page, data);
    await expect(page.getByRole('alert')).toHaveCount(0);
}

module.exports = { seeDashboard, seeNavigation, seeNoticeOnce };
