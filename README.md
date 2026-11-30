# Advanced End-to-End Playwright UI & REST API SQA Portfolio

This repository demonstrates advanced SQA test automation covering multi-step REST API verification and E2E browser UI workflows using **Playwright** with Chromium and Firefox validation.

## What is Covered?
- **API Test Case (`tests/e2e-api-ui.spec.js`):** Integrates standard API methods (`POST`, `GET`) simulating data generation, response assertions, and checking payload formats using JSON verification.
- **UI E2E Checkout Flow (`tests/e2e-api-ui.spec.js`):** Automates the full end-to-end user checkout experience at `SauceDemo`. Specifically validates login validation, real-time cart state counting, checkout inputs, billing summary validation, and "order placed" final assertions.
- **Multi-Browser Testing:** Configured via `playwright.config.js` to run against multiple browser engines (Chromium, Firefox) with automated visual failure screenshot capturing.

## How to Run Locally
1. Install packages: `npm install`
2. Deploy tests: `npx playwright test`
3. Review reports: `npx playwright show-report`
