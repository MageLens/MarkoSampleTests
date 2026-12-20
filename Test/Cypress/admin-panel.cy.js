// Copyright (c)  MageLens

const { withAdmin } = require('./helpers/admin/fixtures');
const { seeLogin, signIn } = require('./helpers/admin/sign-in');
const { filterDrafts, seeDashboard, seeNavigation, seeNoticeOnce } = require('./helpers/admin/dashboard');

describe('Marko Admin Panel', () => {
    it('redirects a guest from the dashboard to sign-in', withAdmin('guest', data => {
        cy.visit(data.paths.dashboard);
        seeLogin(data);
    }));

    it('shows only permitted navigation to an editor', withAdmin('navigation', data => {
        signIn(data);
        seeDashboard(data);
        seeNavigation(data);
    }));

    it('shows an escaped sign-in notice only once', withAdmin('notice', data => {
        signIn(data);
        seeDashboard(data);
        seeNoticeOnce(data);
    }));

    it('filters article drafts on the dashboard', withAdmin('drafts', data => {
        signIn(data);
        seeDashboard(data);
        filterDrafts(data);
    }));
});
