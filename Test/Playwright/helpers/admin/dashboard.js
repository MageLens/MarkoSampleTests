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

async function filterDrafts (page, { query, match, other }) {
    const search = page.getByRole('searchbox', { name: 'Filter drafts' });
    const status = page.getByRole('status');
    await expect(status).toHaveText('2 drafts');
    await search.fill(query);
    await expect(status).toHaveText('1 draft');
    await expect(page.getByText(match)).toBeVisible();
    await expect(page.getByText(other)).toBeHidden();
    await search.clear();
    await expect(status).toHaveText('2 drafts');
    await expect(page.getByText(other)).toBeVisible();
}

module.exports = { filterDrafts, seeDashboard, seeNavigation, seeNoticeOnce };
