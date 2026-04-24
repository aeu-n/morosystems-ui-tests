# MoroSystems UI Tests

Playwright end-to-end tests for the MoroSystems career portal. The test navigates to the MoroSystems website, opens the Careers page, and verifies that the city filter works correctly for each configured city.

## Setup

```bash
git clone <repo-url>
cd morosystems-ui-tests
npm ci
npx playwright install --with-deps chromium
cp .env.example .env   # create local config from the template; edit .env to customise
```

## Environment variables

| Variable | Description | Example |
|----------|-------------|---------|
| `BASE_URL` | Base URL for the tested site | `https://www.morosystems.cz` |
| `PREFERRED_CITIES` | Comma-separated cities to test | `Brno,Praha,Hradec Králové` |
| `HEADLESS` | Run browser headlessly | `true` (default) |
| `SLOW_MO_MS` | Slow down actions by N ms | `0` (default) |

Edit `.env` to change which cities are tested or to run in headed mode.

## Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run all Playwright tests |
| `npm run test:ui:chromium` | Run on Chromium only |
| `npm run test:ui:smoke` | Run tests tagged `@smoke` |
| `npm test -- --project=responsive-mobile` | Run all tests at mobile viewport |
| `npm test -- --project='responsive-*'` | Run all tests at all responsive viewports |
| `npm run test:ui:headed` | Run in headed (visible) browser |
| `npm run test:ui:ui-mode` | Open Playwright UI mode |
| `npm run typecheck` | TypeScript type-check (`tsc --noEmit`) |
| `npm run lint` | ESLint check (includes `eslint-plugin-playwright` rules) |
| `npm run report:html` | Open the HTML test report |

## Viewing the HTML report

After running tests:

```bash
npm run report:html
```

The report shows each test broken into `test.step()` sub-steps with individual timing. Artifacts (screenshots, video, trace) are captured **only on failure** — zero overhead on passing runs, full diagnostics when something breaks.

## Project structure

```
src/
  config/       env.ts              — typed env-var loader
  fixtures/     pages.fixture.ts    — Playwright fixtures (POM injection)
  pages/        *.page.ts           — Page Object Model classes
tests/
  ui/           *.spec.ts           — test specs
```

## Responsive viewport coverage

Three responsive projects run **all existing tests** at different viewports — no separate spec needed:

| Project | Size | Anchor |
|---------|------|--------|
| `responsive-mobile` | 375 x 812 | iPhone 13 portrait |
| `responsive-tablet` | 768 x 1024 | iPad portrait |
| `responsive-desktop` | 1440 x 900 | Standard laptop |

Any new test you add automatically runs at all viewports when you use `--project='responsive-*'`. To add a viewport, add a project in `playwright.config.ts`.

### CI

The GitHub Actions workflow (`.github/workflows/ui-tests.yml`) runs on every push/PR to `main`. It executes both the `chromium` and all `responsive-*` projects. The Playwright HTML report is uploaded as a downloadable artifact.
