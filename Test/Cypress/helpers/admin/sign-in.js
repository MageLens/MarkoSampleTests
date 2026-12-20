// Copyright (c)  MageLens

function seeLogin ({ origin, paths }) {
    cy.url().should('eq', origin + paths.login);
    cy.contains('h1', 'Admin Login').should('be.visible');
    cy.get('#login-email').should('be.enabled');
    cy.get('#login-password').should('have.attr', 'type', 'password');
    cy.get('form').should('have.attr', 'action', paths.login);
    cy.contains('button', 'Sign In').should('be.enabled');
    cy.get('[role="alert"]').should('not.exist');
}

function signIn (data) {
    cy.visit(data.paths.login);
    seeLogin(data);
    cy.get('#login-email').type(data.editor.email);
    cy.get('#login-password').type(data.editor.password, { log: false, parseSpecialCharSequences: false });
    cy.contains('button', 'Sign In').click();
}

module.exports = { seeLogin, signIn };
