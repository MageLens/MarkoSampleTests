// Copyright (c)  MageLens

function withAdmin (journey, run) {
    return () => cy.task('prepareAdmin', journey, { log: false }).then(run);
}

module.exports = { withAdmin };
