# Testing Strategy - SMS Perkasa B2B Platform v2.2

This document outlines the comprehensive testing strategy and guidelines for the SMS Perkasa B2B e-commerce platform v2.2, including unit testing, integration testing, E2E testing, visual regression testing, performance testing, and infrastructure testing.

**Last Updated**: January 2025 (v2.2 - Enhanced with standardized naming conventions and production-ready testing infrastructure)

## Table of Contents

1. [Testing Philosophy](#testing-philosophy)
2. [Test-Driven Development (TDD)](#test-driven-development-tdd)
3. [Testing Structure](#testing-structure)
4. [Unit Testing](#unit-testing)
5. [Integration Testing](#integration-testing)
6. [E2E Testing](#e2e-testing)
7. [Visual Regression Testing](#visual-regression-testing)
8. [Performance Testing](#performance-testing)
9. [Infrastructure Testing](#infrastructure-testing)
10. [Storybook Testing](#storybook-testing)
11. [Running Tests](#running-tests)
12. [Writing Good Tests](#writing-good-tests)
13. [Test Coverage](#test-coverage)

## Testing Philosophy

We follow a **Test-First** approach where tests are written before the implementation code. This ensures:

- High code quality and reliability
- Better design decisions
- Living documentation through tests
- Confidence in refactoring
- Reduced debugging time

## Test-Driven Development (TDD)

### The TDD Cycle

1. **Red**: Write a failing test
2. **Green**: Write minimal code to make the test pass
3. **Refactor**: Improve the code while keeping tests green

### Example TDD Workflow

```typescript
// 1. RED - Write failing test first
describe('formatRupiah', () => {
  it('should format positive numbers to Indonesian currency', () => {
    expect(formatRupiah(1000000)).toBe('Rp 1.000.000');
  });
});

// 2. GREEN - Implement minimal code
export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

// 3. REFACTOR - Improve implementation
export function formatRupiah(amount: number, showSymbol = true): string {
  const formatted = new Intl.NumberFormat('id-ID').format(amount);
  return showSymbol ? `Rp ${formatted}` : formatted;
}
```

## Testing Structure

### Colocated Tests

Tests are placed next to the source files they test:

```txt
src/
├── domains/
│   └── commerce/
│       ├── entities/
│       │   ├── product.ts
│       │   ├── product.spec.ts        # Unit test
│       │   └── index.ts
│       └── services/
│           ├── pricing-calculator.ts
│           └── pricing-calculator.spec.ts
├── presentation/
│   └── components/
│       └── features/
│           └── commerce/
│               └── ProductCard/
│                   ├── ProductCard.tsx
│                   ├── ProductCard.spec.tsx
│                   ├── ProductCard.stories.tsx
│                   └── index.ts
```

### Test File Naming Conventions (v2.2)

- **Unit tests**: `*.spec.ts` or `*.spec.tsx` (standardized convention)
- **Performance tests**: `*.bench.ts` (in `benchmarks/` directory)
- **E2E tests**: `*.spec.ts` (in `e2e/` directory)
- **Visual tests**: `*.spec.ts` (in `e2e/visual/` directory)
- **Story files**: `*.stories.tsx` (for Storybook)

**Important**: All test files must use TypeScript. No JavaScript files are allowed.

## Unit Testing

### What to Test

- Business logic in domain entities
- Value objects validation
- Pure utility functions
- Component behavior (not implementation)
- Custom hooks

### Example Unit Test

```typescript
// src/domains/commerce/entities/product.spec.ts
import { Product } from './product';

describe('Product Entity', () => {
  describe('constructor', () => {
    it('should create a valid product', () => {
      const product = new Product({
        id: 'PROD-001',
        name: 'Besi Beton 10mm',
        price: 85000,
        unit: 'batang',
      });

      expect(product.id).toBe('PROD-001');
      expect(product.name).toBe('Besi Beton 10mm');
      expect(product.price).toBe(85000);
      expect(product.unit).toBe('batang');
    });

    it('should throw error for invalid price', () => {
      expect(() => {
        new Product({
          id: 'PROD-001',
          name: 'Besi Beton',
          price: -100,
          unit: 'batang',
        });
      }).toThrow('Price must be positive');
    });
  });

  describe('applyDiscount', () => {
    it('should apply percentage discount correctly', () => {
      const product = new Product({
        id: 'PROD-001',
        name: 'Besi Beton 10mm',
        price: 100000,
        unit: 'batang',
      });

      const discountedPrice = product.applyDiscount(10); // 10%
      expect(discountedPrice).toBe(90000);
    });
  });
});
```

### Component Testing

```typescript
// src/presentation/components/ui/Button/Button.spec.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
  it('should render with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByText('Click me')).toBeDisabled();
  });
});
```

## Integration Testing

### What to Test in Integration Testing

- Database operations
- API endpoints
- Service layer interactions
- External API integrations

### Example Integration Test

```typescript
// src/infrastructure/repositories/product-repository.spec.ts
import { ProductRepository } from './product-repository';
import { testDb } from '@/__tests__/helpers/test-db';

describe('ProductRepository Integration', () => {
  let repository: ProductRepository;

  beforeAll(async () => {
    await testDb.connect();
    repository = new ProductRepository(testDb);
  });

  afterAll(async () => {
    await testDb.disconnect();
  });

  beforeEach(async () => {
    await testDb.clear();
  });

  it('should create and retrieve a product', async () => {
    const productData = {
      name: 'Besi Beton 10mm',
      price: 85000,
      unit: 'batang',
      stock: 100,
    };

    const created = await repository.create(productData);
    expect(created.id).toBeDefined();

    const retrieved = await repository.findById(created.id);
    expect(retrieved).toMatchObject(productData);
  });
});
```

## E2E Testing

### What to Test in E2E Testing

- Critical user journeys
- Full application workflows
- Cross-browser compatibility
- Mobile responsiveness

### Example E2E Test

```typescript
// e2e/specs/smoke/homepage.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load and display hero section', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/SMS Perkasa/);
    await expect(page.locator('h1')).toContainText('Distributor Baja');

    const ctaButton = page.locator('text=Lihat Katalog Produk');
    await expect(ctaButton).toBeVisible();
  });

  test('should navigate to product catalog', async ({ page }) => {
    await page.goto('/');

    await page.click('text=Lihat Katalog Produk');
    await expect(page).toHaveURL('/produk');
    await expect(page.locator('h1')).toContainText('Katalog Produk');
  });
});
```

## Visual Regression Testing

### Setup

Visual tests use Playwright's screenshot comparison:

```typescript
// e2e/visual/homepage.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Visual Regression', () => {
  test('homepage desktop view', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('homepage-desktop.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('homepage mobile view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      fullPage: true,
    });
  });
});
```

### Visual Testing Standards (v2.2)

- All UI components must have Storybook stories
- Visual regression tests required for user-facing changes
- Test at three viewport sizes: mobile (375px), tablet (768px), desktop (1920px)
- Visual baselines stored in `.playwright/screenshots/`
- Review visual diffs before accepting PRs
- Update baselines only for intentional design changes

### Updating Baselines

```bash
# Update visual regression baselines
npm run test:visual:update
```

## Performance Testing

### What to Test in Performance Testing

- API endpoint response times
- Database query performance
- Component rendering speed
- Search functionality performance
- Bulk operations

### Writing Performance Tests

```typescript
// benchmarks/suites/api/product-search.bench.ts
import { ProductSearchService } from '@/infrastructure/search/elasticsearch/queries/product-search';
import { benchmark } from '@/benchmarks/helpers';

describe('ProductSearchService Performance', () => {
  const searchService = new ProductSearchService();

  benchmark('should search products within 100ms', async () => {
    const results = await searchService.search('besi beton');
    return results;
  }, {
    maxDuration: 100, // milliseconds
    iterations: 1000
  });

  benchmark('should handle concurrent searches', async () => {
    const searches = Array(10).fill(null).map(() =>
      searchService.search('steel plate')
    );
    return Promise.all(searches);
  }, {
    maxDuration: 500,
    iterations: 100
  });
});
```

### Performance Baseline Management

```bash
# Run all benchmarks
npm run benchmark

# Run specific benchmark suite
npm run benchmark -- api/product-search

# Compare with baseline
npm run benchmark:compare

# Update baseline after improvements
npm run benchmark:update-baseline
```

## Infrastructure Testing

### Health Check Testing

```typescript
// src/health/checks/database-check.spec.ts
import { DatabaseHealthCheck } from './database-check';
import { HealthCheckResult } from '../types';

describe('DatabaseHealthCheck', () => {
  it('should report healthy when database is accessible', async () => {
    const check = new DatabaseHealthCheck();
    const result: HealthCheckResult = await check.execute();

    expect(result.status).toBe('healthy');
    expect(result.latency).toBeLessThan(100);
  });
});
```

### Rate Limiting Testing

```typescript
// src/infrastructure/rate-limiting/strategies/token-bucket.spec.ts
import { TokenBucket } from './token-bucket';
import { RateLimitConfig } from '../types';

describe('TokenBucket', () => {
  it('should allow requests within rate limit', () => {
    const config: RateLimitConfig = {
      capacity: 10,
      refillRate: 2 // 2 tokens per second
    };
    const bucket = new TokenBucket(config);

    for (let i = 0; i < 10; i++) {
      expect(bucket.consume()).toBe(true);
    }

    // 11th request should fail
    expect(bucket.consume()).toBe(false);
  });
});
```

### Cache Testing

```typescript
// src/infrastructure/cache/providers/redis/redis-cache.spec.ts
import { RedisCache } from './redis-cache';
import { CacheOptions } from '../../types';

interface ProductCache {
  name: string;
  price: number;
}

describe('RedisCache', () => {
  let cache: RedisCache;

  beforeEach(() => {
    cache = new RedisCache({ mock: true });
  });

  it('should store and retrieve values', async () => {
    const product: ProductCache = { name: 'Steel Bar', price: 85000 };
    await cache.set('product:123', product);
    const value = await cache.get<ProductCache>('product:123');

    expect(value).toEqual(product);
  });
});
```

## Storybook Testing

### Component Story Structure

```typescript
// src/presentation/components/features/commerce/ProductCard/ProductCard.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ProductCard } from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Features/Commerce/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    product: {
      id: 'PROD-001',
      name: 'Besi Beton 10mm',
      price: 85000,
      unit: 'batang',
      imageUrl: '/images/products/besi-beton-10mm.jpg',
    },
  },
};

export const WithDiscount: Story = {
  args: {
    product: {
      id: 'PROD-002',
      name: 'Plat Baja 5mm',
      price: 125000,
      discountedPrice: 110000,
      unit: 'lembar',
      imageUrl: '/images/products/plat-baja-5mm.jpg',
    },
  },
};

export const OutOfStock: Story = {
  args: {
    product: {
      id: 'PROD-003',
      name: 'Besi Hollow 4x4',
      price: 95000,
      unit: 'batang',
      stock: 0,
      imageUrl: '/images/products/besi-hollow-4x4.jpg',
    },
  },
};
```

### Story Categories

- `Components/` - Base UI components (buttons, inputs, cards)
- `Features/` - Feature-specific components organized by domain
- `Layouts/` - Layout components (headers, footers, sidebars)
- `Pages/` - Full page components

### Running Storybook

```bash
# Start Storybook development server
npm run storybook

# Build Storybook for deployment
npm run build-storybook

# Run Storybook tests
npm run test-storybook
```

## Running Tests

### Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test product.spec.ts

# Run tests matching pattern
npm test -- --testNamePattern="should format"

# Run E2E tests
npm run test:e2e

# Run visual regression tests
npm run test:visual

# Run tests in CI mode
npm run test:ci
```

### Using Deployment Commands

```bash
# Run all tests
make test

# Run tests in watch mode
make test-watch

# Run tests with coverage
make test-coverage

# Run E2E tests
make test-e2e

# Run visual tests
make test-visual
```

## Writing Good Tests

### Best Practices

1. **Descriptive Test Names**

   ```typescript
   // ❌ Bad
   it('should work', () => {});

   // ✅ Good
   it('should return formatted currency with Rp symbol for positive amounts', () => {});
   ```

2. **Arrange-Act-Assert Pattern**

   ```typescript
   it('should calculate total with tax', () => {
     // Arrange
     const basePrice = 1000000;
     const taxRate = 0.11;

     // Act
     const result = calculatePriceWithTax(basePrice, taxRate);

     // Assert
     expect(result.total).toBe(1110000);
   });
   ```

3. **Test One Thing**

   ```typescript
   // ❌ Bad - Testing multiple things
   it('should validate and format phone number', () => {
     expect(isValidPhone('+62812345678')).toBe(true);
     expect(formatPhone('+62812345678')).toBe('+62 812 345 678');
   });

   // ✅ Good - Separate tests
   it('should validate Indonesian phone number', () => {
     expect(isValidPhone('+62812345678')).toBe(true);
   });

   it('should format phone number with spaces', () => {
     expect(formatPhone('+62812345678')).toBe('+62 812 345 678');
   });
   ```

4. **Use Test Factories**

   ```typescript
   // test-factories.ts
   export const createTestProduct = (overrides = {}) => ({
     id: 'PROD-TEST-001',
     name: 'Test Product',
     price: 100000,
     unit: 'pcs',
     ...overrides,
   });

   // In tests
   const product = createTestProduct({ price: 200000 });
   ```

5. **Mock External Dependencies**

   ```typescript
   jest.mock('@/infrastructure/email/sendgrid');

   it('should send order confirmation email', async () => {
     const mockSend = jest.fn().mockResolvedValue({ id: 'msg-123' });
     (sendEmail as jest.Mock).mockImplementation(mockSend);

     await orderService.confirmOrder(orderId);

     expect(mockSend).toHaveBeenCalledWith({
       to: 'customer@example.com',
       template: 'order-confirmation',
       data: expect.objectContaining({ orderId }),
     });
   });
   ```

## Test Coverage

### Coverage Goals

- Overall: **80%** minimum
- Critical paths: **95%** minimum
- Domain layer: **90%** minimum
- New code: **100%** (enforced via pre-commit)

### Viewing Coverage

```bash
# Generate coverage report
npm run test:coverage

# Open HTML report
open coverage/lcov-report/index.html
```

### Coverage Configuration

```javascript
// jest.config.js
module.exports = {
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
    './src/domains/': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};
```

## Continuous Integration

Tests run automatically on:

- Pre-commit (unit tests for changed files)
- Pre-push (full test suite)
- Pull requests (all tests + coverage)
- Main branch (full suite + E2E + visual)

### Git Hooks

```bash
# .husky/pre-commit
npm run test:staged

# .husky/pre-push
npm run test:ci
```

## Debugging Tests

### VS Code Debugging

```json
// .vscode/launch.json
{
  "type": "node",
  "request": "launch",
  "name": "Jest Current File",
  "program": "${workspaceFolder}/node_modules/.bin/jest",
  "args": ["${fileBasename}", "--runInBand"],
  "console": "integratedTerminal",
  "internalConsoleOptions": "neverOpen"
}
```

### Debugging Common Issues

1. **Async Tests**

   ```typescript
   // ❌ Missing async/await
   it('should fetch data', () => {
     const data = fetchData();
     expect(data).toBeDefined();
   });

   // ✅ Proper async handling
   it('should fetch data', async () => {
     const data = await fetchData();
     expect(data).toBeDefined();
   });
   ```

2. **Cleanup**

   ```typescript
   afterEach(() => {
     jest.clearAllMocks();
     cleanup(); // React Testing Library
   });
   ```

3. **Flaky Tests**
   - Use `waitFor` for async operations
   - Mock timers when testing time-dependent code
   - Use fixed dates/times in tests

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)
