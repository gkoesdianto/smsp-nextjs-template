# Visual Testing Guide - SMS Perkasa B2B Platform v2.2

This guide covers visual testing strategies for the SMS Perkasa B2B Platform v2.2 using Storybook for component documentation and Playwright for visual regression testing.

**Version**: 2.2  
**Audience**: Frontend Developers, QA Engineers  
**Last Updated**: January 2025 (v2.2 - Focused guide for visual testing)

## 📑 Table of Contents

- [🎯 Overview](#-overview)
- [📚 Storybook for Component Documentation](#-storybook-for-component-documentation)
- [🔍 Playwright Visual Regression Testing](#-playwright-visual-regression-testing)
- [🔄 Visual Testing Workflow](#-visual-testing-workflow)
- [🐛 Debugging Visual Test Failures](#-debugging-visual-test-failures)
- [✅ Best Practices](#-best-practices)
- [🛠️ Tools and Resources](#️-tools-and-resources)
- [🚀 Future Enhancements](#-future-enhancements)
- [🔧 Troubleshooting](#-troubleshooting)
- [📝 Changelog](#-changelog)

## 🎯 Overview

Visual testing ensures UI consistency across changes by comparing screenshots of components and pages. We use two complementary approaches:

1. **Storybook**: Component-level visual documentation and testing
2. **Playwright**: Full-page visual regression testing

> **Note**: For general testing conventions, TDD approach, and other testing types, please refer to the [Testing Guide](./testing-guide.md).

## 📚 Storybook for Component Documentation

### Writing Stories

Every component should have a corresponding story file that documents its various states:

```typescript
// src/presentation/components/ui/Button/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import { ButtonProps } from './types';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'Base button component with multiple variants and states'
      }
    }
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
      description: 'Visual style variant'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default state
export const Default: Story = {
  args: {
    children: 'Click me',
    variant: 'primary'
  }
};

// All variants
export const Variants: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  )
};

// Loading states
export const Loading: Story = {
  args: {
    children: 'Loading...',
    isLoading: true
  }
};

// Disabled states
export const Disabled: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button disabled variant="primary">Disabled Primary</Button>
      <Button disabled variant="secondary">Disabled Secondary</Button>
    </div>
  )
};
```

### Story Categories (v2.2)

Organize stories by their function in the application:

```txt
Components/           # Base UI components (shadcn/ui)
├── Button         
├── Card
├── Input
└── Modal

Features/            # Feature-specific components by domain
├── Commerce/
│   ├── ProductCard
│   ├── CartSummary
│   └── CheckoutForm
├── Account/
│   ├── LoginForm
│   └── AccountMenu
└── Support/
    └── ChatWidget

Layouts/             # Layout components (v2.2)
├── MainLayout
├── AuthLayout
├── AdminLayout
└── CheckoutLayout

Pages/               # Page-level compositions (v2.2)
├── Commerce/
│   ├── ProductListingPage
│   └── ProductDetailPage
└── Account/
    └── ProfilePage
```

For the complete project structure including all domains and infrastructure, see [Project Structure](../architecture/project-structure.md).

### Best Practices for Stories

1. **Document All States**

   ```typescript
   export const AllStates: Story = {
     render: () => (
       <>
         <ProductCard status="available" />
         <ProductCard status="limited" />
         <ProductCard status="out-of-stock" />
         <ProductCard status="discontinued" />
       </>
     )
   };
   ```

2. **Include Interaction States**

   ```typescript
   export const Hover: Story = {
     parameters: {
       pseudo: { hover: true }
     }
   };

   export const Focus: Story = {
     parameters: {
       pseudo: { focus: true }
     }
   };
   ```

3. **Add Controls for Dynamic Props**

   ```typescript
   export const Playground: Story = {
     args: {
       title: 'Besi Beton 10mm',
       price: 85000,
       unit: 'batang',
       discount: 10
     }
   };
   ```

## 🔍 Playwright Visual Regression Testing

### Setting Up Visual Tests

Visual regression tests capture screenshots and compare them against baselines:

```typescript
// e2e/visual/homepage.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Homepage Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for fonts and images to load
    await page.waitForLoadState('networkidle');
  });

  test('desktop view', async ({ page }) => {
    await expect(page).toHaveScreenshot('homepage-desktop.png', {
      fullPage: true,
      animations: 'disabled'
    });
  });

  test('tablet view', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page).toHaveScreenshot('homepage-tablet.png', {
      fullPage: true
    });
  });

  test('mobile view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      fullPage: true
    });
  });
});
```

### Testing Responsive Behavior

Test all breakpoints to ensure responsive design works correctly:

```typescript
// e2e/visual/responsive.spec.ts
import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'desktop-xl', width: 1920, height: 1080 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 667 },
  { name: 'mobile-small', width: 320, height: 568 }
];

viewports.forEach(({ name, width, height }) => {
  test(`product grid - ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/produk');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('.product-grid')).toHaveScreenshot(
      `product-grid-${name}.png`
    );
  });
});
```

### Testing Interactive States

Capture screenshots of interactive elements in different states:

```typescript
// e2e/visual/interactive.spec.ts
import { test, expect } from '@playwright/test';

test('dropdown menu states', async ({ page }) => {
  await page.goto('/');
  
  // Closed state
  await expect(page.locator('.account-menu')).toHaveScreenshot(
    'account-menu-closed.png'
  );
  
  // Open state
  await page.click('.account-menu-trigger');
  await expect(page.locator('.account-menu')).toHaveScreenshot(
    'account-menu-open.png'
  );
  
  // Hover state
  await page.hover('.account-menu-item:first-child');
  await expect(page.locator('.account-menu')).toHaveScreenshot(
    'account-menu-hover.png'
  );
});
```

### Managing Baselines

#### Updating Baselines

When intentional design changes are made:

```bash
# Update all baselines
npm run test:visual:update

# Update specific test baselines
npm run test:visual:update -- --grep "homepage"
```

#### Baseline Storage (v2.2)

Visual regression baselines are stored in `.playwright/screenshots/` organized by viewport. For details on all Playwright configuration locations, see [Project Structure](../architecture/project-structure.md).

#### Cross-Platform Baselines

Handle OS-specific rendering differences:

```typescript
// playwright.config.ts
export default defineConfig({
  use: {
    // Consistent rendering across platforms
    fontFamily: 'Arial, sans-serif',
    colorScheme: 'light',
    // Disable animations for consistent screenshots
    animations: 'disabled',
    // Set consistent locale
    locale: 'id-ID'
  },
  
  expect: {
    // Allow small differences for cross-platform compatibility
    toHaveScreenshot: { 
      threshold: 0.2,
      maxDiffPixelRatio: 0.02
    }
  }
});
```

## 🔄 Visual Testing Workflow

### 1. Component Development

```bash
# Start Storybook during development
npm run storybook
```

Example of component file organization with stories:

```txt
ProductCard/
├── ProductCard.tsx
├── ProductCard.spec.tsx
├── ProductCard.stories.tsx
└── index.ts
```

For the complete project structure showing where components are organized, see [Project Structure](../architecture/project-structure.md).

### 2. Visual Review Process

1. **Development**: Create/update component with story
2. **Local Testing**: Run visual tests locally
3. **PR Review**: Review visual changes in PR
4. **Baseline Update**: Update baselines if changes are approved
5. **Merge**: Commit new baselines with code

### 3. CI/CD Integration

```yaml
# .github/workflows/visual-regression.yml
name: Visual Regression Tests

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  visual-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
        
      - name: Run visual tests
        run: npm run test:visual
        
      - name: Upload diff artifacts
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: visual-diff
          path: test-results/
```

## 🐛 Debugging Visual Test Failures

### 1. Local Debugging

```bash
# Run with UI mode for debugging
npx playwright test --ui

# Run specific test with debug
npx playwright test homepage.visual.spec.ts --debug
```

### 2. Common Issues and Solutions

#### Flaky Screenshots

```typescript
// Wait for specific elements before screenshot
await page.waitForSelector('.hero-image', { state: 'visible' });
await page.waitForTimeout(100); // Small delay for animations

await expect(page).toHaveScreenshot('homepage.png');
```

#### Font Loading Issues

```typescript
// Ensure fonts are loaded
await page.evaluateHandle(() => document.fonts.ready);
await page.waitForLoadState('networkidle');
```

#### Dynamic Content

```typescript
// Mock dynamic content for consistent screenshots
await page.route('**/api/featured-products', async route => {
  await route.fulfill({
    json: mockFeaturedProducts
  });
});
```

### 3. Reviewing Differences

When tests fail, Playwright generates diff images:

```txt
test-results/
├── homepage-visual-spec-desktop-view/
│   ├── homepage-desktop-actual.png
│   ├── homepage-desktop-expected.png
│   └── homepage-desktop-diff.png
```

## ✅ Best Practices

### 1. Component Stories

- Include all visual states (default, hover, focus, disabled, loading, error)
- Document responsive behavior
- Add accessibility annotations
- Use consistent data in examples

### 2. Visual Tests

- Disable animations and transitions
- Mock dynamic data and timestamps
- Test all breakpoints
- Wait for content to fully load
- Use semantic selectors

### 3. Baseline Management

- Review all visual changes before updating baselines
- Commit baseline updates separately from code changes
- Document why baselines were updated in commit messages
- Keep baselines in version control

### 4. Performance

- Limit full-page screenshots to critical pages
- Use component-level screenshots for detailed testing
- Run visual tests in parallel
- Cache browser installations in CI

## 🛠️ Tools and Resources

### Storybook Addons

```json
{
  "devDependencies": {
    "@storybook/addon-a11y": "^8.x",
    "@storybook/addon-viewport": "^8.x",
    "@storybook/addon-docs": "^8.x",
    "@storybook/addon-controls": "^8.x",
    "@storybook/addon-actions": "^8.x",
    "@storybook/addon-links": "^8.x"
  }
}
```

### Playwright Configuration

```typescript
// playwright-visual.config.ts
export default defineConfig({
  testDir: './e2e/visual',
  outputDir: './test-results',
  
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] }
    }
  ],
  
  use: {
    screenshot: {
      mode: 'only-on-failure',
      fullPage: true
    }
  }
});
```

### Useful Commands

```bash
# Storybook
npm run storybook              # Start Storybook dev server
npm run build-storybook        # Build static Storybook

# Visual Tests
npm run test:visual            # Run visual regression tests
npm run test:visual:update     # Update baselines
npm run test:visual -- --ui    # Run with UI mode

# Specific viewport testing
npm run test:visual -- --project="Mobile Safari"
```

## 🚀 Future Enhancements

### Chromatic Integration

When the project scales, consider integrating Chromatic for:

- Cloud-based visual testing
- Automatic PR reviews
- Cross-browser testing
- Component history tracking

```json
{
  "scripts": {
    "chromatic": "chromatic --project-token=$CHROMATIC_PROJECT_TOKEN"
  }
}
```

### Percy Integration

Alternative visual testing service:

```typescript
// percy.config.js
module.exports = {
  version: 2,
  snapshot: {
    widths: [375, 768, 1440],
    minHeight: 1024
  }
};
```

## 🔧 Troubleshooting

### Common Issues

1. **Different screenshots across machines**
   - Use Docker for consistent environment
   - Set explicit viewport sizes
   - Disable font smoothing

2. **Timeout errors**
   - Increase timeout for slower connections
   - Wait for specific elements
   - Use `networkidle` state

3. **Memory issues with full-page screenshots**
   - Break long pages into sections
   - Reduce screenshot quality
   - Run tests sequentially

### Debug Mode

```bash
# Enable Playwright debug mode
DEBUG=pw:api npm run test:visual

# Save trace for debugging
npm run test:visual -- --trace on
```

## 📝 Changelog

### [2.2] - January 2025

- Added standardized document format with emoji icons
- Added Version and Audience metadata
- Added comprehensive Table of Contents
- Enhanced sections with emoji headers for better navigation
- Maintained all existing content while improving structure

### [2.1] - December 2024

- Updated for Next.js 15 and new project structure
- Added Storybook 8.x configuration
- Enhanced Playwright visual testing examples
- Added responsive testing strategies

### [2.0] - November 2024

- Initial visual testing guide creation
- Integrated Storybook for component documentation
- Added Playwright visual regression testing setup
- Included best practices and troubleshooting guides
