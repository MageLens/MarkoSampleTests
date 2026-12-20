<!-- Copyright (c)  MageLens -->

# Marko sample tests

The [Cypress](Test/Cypress) and [Playwright](Test/Playwright) projects exercise [Marko Admin Panel](https://packagist.org/packages/marko/admin-panel) 0.18.0 with its published Twig or Latte templates. Both cover guest redirection, permission-filtered navigation, an escaped sign-in notice that disappears on reload and a dashboard filter that hides and restores article drafts.

## Run with native runners

Use a disposable local Marko project on PHP 8.6 with PDO SQLite, mbstring or its Symfony polyfill, Node 22 or 24, and one view engine. Set the project root and origin, and choose a test-only password. Keep the same password for subsequent runs against the same database.

```sh
export MARKO_ROOT=/absolute/path/to/test-project
export MARKO_BASE_URL=http://127.0.0.1:8080
export MARKO_EDITOR_PASSWORD="$(node -p "require('node:crypto').randomBytes(24).toString('hex')")"
```

Install the panel, drivers and CLI in that project. For Latte replace `marko/admin-panel-twig` with `marko/admin-panel-latte`.

```sh
composer --working-dir="$MARKO_ROOT" require marko/admin-panel-twig:0.18.0 marko/database-sqlite:0.18.0 marko/session-file:0.18.0 marko/cache-array:0.18.0 marko/hashing:0.18.0 marko/cli:0.18.0
```

Set `config/database.php` to return `['driver' => 'sqlite', 'database' => 'database/marko-sample.sqlite']`. Keep the default `/admin` route. Use HTTPS or configure the test application's session cookie for local HTTP. Run these commands from this repository before starting the application.

```sh
mkdir -p "$MARKO_ROOT/app" "$MARKO_ROOT/database" "$MARKO_ROOT/public"
cp -n Test/Playwright/fixtures/public/drafts.js "$MARKO_ROOT/public/"
test ! -e "$MARKO_ROOT/app/example" && cp -R Test/Playwright/fixtures/example "$MARKO_ROOT/app/example"
(cd "$MARKO_ROOT" && php vendor/bin/marko db:migrate --generate --no-interaction)
```

Both projects include the same small test module. It registers a menu, a login notice and an article drafts widget. The widget uses the sample application script at /drafts.js. All pages come from the installed panel. Start the application at `MARKO_BASE_URL` and run one of these projects at a time.

```sh
cd Test/Playwright
npm ci
npx playwright install --with-deps chromium
npx playwright test
```

To select one journey, add `--grep 'shows an escaped sign-in notice only once'`. Optionally set `CHROME_FOR_TESTING` to a local browser executable.

```sh
cd Test/Cypress
npm ci
npx cypress run
```

Both projects also support `npm test`. Cypress uses Electron by default. Use `npx cypress run --browser chrome` with an installed Chrome.

## Test data and recovery

The guest test requires no user. Before either signed-in journey, the runner invokes the fixture through PHP CLI in `MARKO_ROOT`. Set `MARKO_PHP` for a different PHP executable. The fixture checks the SQLite file, creates an unprivileged editor if absent and verifies the account before the browser visits a page. An existing account with different credentials, roles or status is left intact and stops the test. Use a fresh disposable database or the original test password to retry.

Run `node --test tests/*.test.cjs` to check fixture parity. See [AGENTS.md](AGENTS.md) for the separation between data, browser journeys and the caller.
