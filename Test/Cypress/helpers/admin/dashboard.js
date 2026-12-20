// Copyright (c)  MageLens

function seeDashboard ({ origin, paths }) {
    cy.url().should('eq', origin + paths.dashboard);
    cy.contains('h1', 'Dashboard').should('be.visible');
}

function seeNavigation ({ paths, section, visible, hidden }) {
    cy.get('main li').should('have.length', 1).and('contain.text', section);
    cy.get('nav[aria-label="Admin navigation"]').within(() => {
        cy.contains('a', visible).should('have.attr', 'href', paths.dashboard);
        cy.contains('a', hidden).should('not.exist');
    });
}

function seeNoticeOnce (data) {
    cy.get('[role="alert"]').should('have.length', 1).and('contain.text', data.notice);
    cy.reload();
    seeDashboard(data);
    cy.get('[role="alert"]').should('not.exist');
}

module.exports = { seeDashboard, seeNavigation, seeNoticeOnce };
