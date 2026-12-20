// Copyright (c)  MageLens

const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

for (const runner of ['Cypress', 'Playwright']) {
    const { prepareJourney } = require('../Test/' + runner + '/fixtures/journeys');
    test(runner + ' only prepares an editor for signed-in journeys', () => {
        let calls = 0;
        const editor = () => ({ id: ++calls });
        assert.equal(prepareJourney('guest', editor).paths.dashboard, '/admin');
        assert.equal(calls, 0);
        assert.equal(prepareJourney('notice', editor).editor.id, 1);
        assert.equal(prepareJourney('navigation', editor).editor.id, 2);
        assert.throws(() => prepareJourney('unknown', editor), /Unknown/);
        assert.equal(prepareJourney('drafts', editor).editor.id, 3);
        assert.equal(calls, 3);
    });
}

test('the two standalone projects ship the same fixture code and journeys', () => {
    const files = runner => {
        const root = path.join(__dirname, '../Test', runner);
        const fixtures = fs.readdirSync(path.join(root, 'fixtures'), { recursive: true })
            .map(name => 'fixtures/' + name);
        const code = {};
        for (const name of ['fixtures.cjs', ...fixtures]) {
            const file = path.join(root, name);
            if (fs.statSync(file).isFile()) code[name] = fs.readFileSync(file, 'utf8');
        }
        const spec = fs.readFileSync(path.join(root, runner === 'Cypress' ? 'admin-panel.cy.js' : 'admin-panel.spec.js'), 'utf8');
        const titles = Array.from(spec.matchAll(/^    (?:test|it)\('([^']+)'/gm), match => match[1]);
        assert.equal(titles.length, 4);
        return { code, titles };
    };
    assert.deepEqual(files('Cypress'), files('Playwright'));
});
