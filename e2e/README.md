# E2E Testing with Playwright

This directory contains end-to-end (E2E) and visual regression tests for the SMS Perkasa storefront application.

## Structure

```txt
e2e/
├── fixtures/         # Test data and mock responses
├── utils/            # Helper functions and utilities
├── visual/           # Visual regression tests
├── *.spec.ts         # E2E test files
└── README.md         # This file
```

## Running Tests

### Prerequisites

First, install Playwright browsers:

```bash
npm run playwright:install
```

### Running E2E Tests

```bash
# Run all E2E tests
npm run test:e2e

# Run tests in headed mode (with browser UI)
npm run test:e2e:headed

# Run tests in UI mode (interactive)
npm run test:e2e:ui

# Run specific test file
npm run test:e2e homepage.spec.ts

# Run tests in specific browser
npm run test:e2e -- --project=chromium
```

### Running Visual Regression Tests

```bash
# Run visual regression tests
npm run test:visual

# Update visual regression baselines
npm run test:visual:update

# Run visual tests for specific viewport
npm run test:visual -- --project=visual-mobile
```

## Writing Tests

### Basic E2E Test

```typescript
import { test, expect } from '@playwright/test';

test('should display product listing', async ({ page }) => {
  await page.goto('/products');

  const products = page.locator('[data-testid="product-card"]');
  await expect(products).toHaveCount(12);
});
```

### Visual Regression Test

```typescript
import { test, expect } from '@playwright/test';

test('homepage visual regression', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
  });
});
```

## Test Helpers

Use the provided utilities in `utils/test-helpers.ts`:

- `waitForPageLoad()` - Wait for page to fully load
- `checkAccessibility()` - Run accessibility checks
- `takeScreenshot()` - Take consistent screenshots
- `getPerformanceMetrics()` - Get page performance data
- `testId()` - Helper for data-testid selectors

## Best Practices

1. **Use data-testid attributes** for reliable element selection
2. **Wait for page load** before assertions
3. **Mock external APIs** for consistent results
4. **Test mobile viewports** for responsive design
5. **Include accessibility checks** in critical flows
6. **Keep tests independent** - each test should run in isolation
7. **Use descriptive test names** that explain the scenario

## Visual Regression Testing

Visual regression tests help catch unintended UI changes:

1. **Baseline images** are stored in `.playwright/screenshots/`
2. **Update baselines** when intentional changes are made
3. **Review diffs carefully** before accepting changes
4. **Test multiple viewports** (desktop, tablet, mobile)
5. **Disable animations** for consistent screenshots

## Debugging

### Debug a single test

```bash
npm run test:e2e -- --debug homepage.spec.ts
```

### View test report

```bash
npx playwright show-report
```

### Trace viewer for failed tests

```bash
npx playwright show-trace trace.zip
```

## CI/CD Integration

Tests run automatically on:

- Push to `main` or `develop` branches
- Pull requests

Visual regression failures will:

- Upload diff images as artifacts
- Comment on PR with link to view diffs

## Configuration

- `playwright.config.ts` - Main E2E test configuration
- `playwright-visual.config.ts` - Visual regression test configuration

See configuration files for customization options.
