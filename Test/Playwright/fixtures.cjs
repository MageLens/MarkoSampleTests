// Copyright (c)  MageLens

const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { prepareJourney } = require('./fixtures/journeys');

function editor () {
    const { MARKO_ROOT: root, MARKO_EDITOR_PASSWORD: password, MARKO_PHP: php } = process.env;
    if (!root || !password) throw new Error('Set MARKO_ROOT and MARKO_EDITOR_PASSWORD for editor tests.');
    const result = spawnSync(php || 'php', [path.join(__dirname, 'fixtures/editor.php')], {
        cwd: root, encoding: 'utf8'
    });
    if (result.status !== 0 || result.stdout !== 'marko-sample-editor@example.test') {
        throw new Error('Cannot prepare the sample editor. Check PHP, the disposable SQLite database and existing user.');
    }
    return { email: result.stdout, password };
}

function prepare (journey) {
    const url = new URL(process.env.MARKO_BASE_URL);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.href !== url.origin + '/') {
        throw new Error('Set MARKO_BASE_URL to the test application origin.');
    }
    return { origin: url.origin, ...prepareJourney(journey, editor) };
}

module.exports = { prepare };
