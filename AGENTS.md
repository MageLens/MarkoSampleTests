<!-- Copyright (c)  MageLens -->

# MarkoSampleTests responsibilities

Keep both native projects self-contained. This repository owns the browser journeys, helpers and test data. The caller provisions the application, installs dependencies and manages coverage and reports.

- Give equivalent Cypress and Playwright journeys the same titles. Keep browser actions and assertions in helpers.
- Prepare only the records a test needs before visiting the application. Each test must work by itself and on repeated runs. Verify existing fixtures and reject conflicts.
- Use explicit connection settings and a disposable SQLite database. Keep setup in the CLI and credentials out of logs.
- Keep environment provisioning, launcher detection, runner patches and coverage management out of this repository.
