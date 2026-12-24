# References

How to build and exercise this product. The evaluator reads this file and nothing else
to learn how to check behaviour, so make every command copy-pasteable. Run them all from the project folder.

## Build

Node 26.

```sh
npm ci && npx playwright install chromium
npm run build
```

## Exercise

A web app: use Start, Drive and Stop below. The server renders the pages, so their HTML can also be read with curl:

```sh
curl -fsS http://localhost:3000/
```

An AC's own test, after Stop (`next dev` runs once per project folder). It starts its own app on port 3100 with a
new, empty database:

```sh
node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/smoke/home.spec.ts
```

## Start

With a new, empty database. Ready when the last command returns (the home page answers 200).

```sh
mkdir -p test-results
DATABASE_PATH="$(mktemp -d)/app.db" npm run dev -- --port 3000 > test-results/dev.log 2>&1 & echo $! > test-results/dev.pid
curl -fsS --retry 60 --retry-delay 1 --retry-all-errors -o /dev/null http://localhost:3000/
```

## Drive

Base URL `http://localhost:3000/`. No test accounts and no seed data yet. The tool is Playwright, from the project
folder. Find elements by `data-testid`; read their text or the accessibility tree rather than screenshots:

```sh
node --input-type=module -e "
import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://localhost:3000/');
console.log(await page.getByTestId('app-title').textContent());
console.log(await page.locator('body').ariaSnapshot());
await browser.close();
"
```

## Stop

```sh
kill "$(cat test-results/dev.pid)"
```

## Limits

Third-party services with no local stand-in cannot be checked here. ACs that need them are Type: manual.

App-side files that can steer an AC test's run: `package.json` (the `dev` script) and `next.config.ts`. Read a change
to them as code.
