# Testing Guide - SMS Perkasa B2B Platform v2.2

This comprehensive guide covers all testing approaches for the SMS Perkasa B2B Platform v2.2, including Test-Driven Development (TDD), unit testing, integration testing, E2E testing, performance testing, and infrastructure testing.

**Version**: v2.2
**Audience**: Full-Stack Developers, QA Engineers, DevOps Engineers
**Last Updated**: January 2025 (v2.2 - Consolidated guide combining TDD and testing strategies)

## 📑 Table of Contents

1. [🎯 Testing Philosophy](#-testing-philosophy)
2. [🔄 Test-Driven Development (TDD)](#-test-driven-development-tdd)
3. [📋 Testing Conventions](#-testing-conventions)
4. [🧪 Testing Types & Examples](#-testing-types--examples)
5. [▶️ Running Tests](#️-running-tests)
6. [✨ Writing Good Tests](#-writing-good-tests)
7. [📊 Test Coverage](#-test-coverage)
8. [🚀 CI/CD Integration](#-cicd-integration)
9. [🐛 Debugging Tests](#-debugging-tests)
10. [📚 Resources](#-resources)

## 🎯 Testing Philosophy

We follow a **Test-First** approach where tests are written before the implementation code. This ensures:

- **Better Design**: Writing tests first forces you to think about the interface before implementation
- **Confidence**: Every line of code is covered by tests
- **Documentation**: Tests serve as living documentation
- **Refactoring Safety**: Changes can be made confidently
- **Fewer Bugs**: Issues are caught early in development

## 🔄 Test-Driven Development (TDD)

### The TDD Cycle

1. **Red** - Write a failing test
2. **Green** - Write minimal code to make the test pass
3. **Refactor** - Improve the code while keeping tests green

### TDD Workflow Example

Let's implement a product pricing calculator using TDD:

#### Step 1: Red - Write a Failing Test

```typescript
// src/domains/commerce/services/product-pricing-calculator.spec.ts
import { ProductPricingCalculator } from './product-pricing-calculator';
import { PricingParams, PricingResult } from '../types';

describe('ProductPricingCalculator', () => {
  it('should calculate price for retail quantity', () => {
    const calculator = new ProductPricingCalculator();
    const params: PricingParams = {
      basePrice: 100000,
      quantity: 500, // 500 kg
      customerType: 'retail'
    };

    const result: PricingResult = calculator.calculate(params);

    expect(result.unitPrice).toBe(100000);
    expect(result.totalPrice).toBe(50000000);
    expect(result.discount).toBe(0);
  });
});
```

Run the test: `npm test product-pricing-calculator.spec.ts`

The test fails because `ProductPricingCalculator` doesn't exist yet.

#### Step 2: Green - Make the Test Pass

Write the minimal code to make the test pass:

```typescript
// src/domains/commerce/services/product-pricing-calculator.ts
import { PricingParams, PricingResult } from '../types';

export class ProductPricingCalculator {
  calculate(params: PricingParams): PricingResult {
    return {
      unitPrice: params.basePrice,
      totalPrice: params.basePrice * params.quantity,
      discount: 0
    };
  }
}
```

#### Step 3: Refactor

Now that tests are passing, refactor for better code:

```typescript
interface PricingTier {
  threshold: number;
  discount: number;
  name: string;
}

export class ProductPricingCalculator {
  private readonly pricingTiers: PricingTier[] = [
    { threshold: 20000, discount: 0.10, name: 'bulk' },
    { threshold: 5000, discount: 0.05, name: 'wholesale' },
    { threshold: 0, discount: 0, name: 'retail' }
  ];

  calculate(params: PricingParams): PricingResult {
    const tier = this.getPricingTier(params.quantity);
    const unitPrice = this.applyDiscount(params.basePrice, tier.discount);

    return {
      unitPrice,
      totalPrice: unitPrice * params.quantity,
      discount: tier.discount * 100,
      tierName: tier.name
    };
  }

  private getPricingTier(quantity: number): PricingTier {
    return this.pricingTiers.find(tier => quantity >= tier.threshold)!;
  }

  private applyDiscount(basePrice: number, discount: number): number {
    return basePrice * (1 - discount);
  }
}
```

### TDD Best Practices

1. **Start Small**: Begin with the simplest test case and gradually add complexity
2. **One Assertion Per Test**: Keep tests focused on a single behavior
3. **Test Behavior, Not Implementation**: Focus on what the code does, not how
4. **Use Descriptive Test Names**: Make test intent clear
5. **Follow AAA Pattern**: Arrange-Act-Assert

## 📋 Testing Conventions

### File Naming Conventions

- **Unit tests**: `*.spec.ts` or `*.spec.tsx` (colocated with source files)
- **Performance tests**: `*.bench.ts` (in `benchmarks/` directory)
- **E2E tests**: `*.spec.ts` (in `e2e/` directory)
- **Visual tests**: `*.spec.ts` (in `e2e/visual/` directory)
- **Story files**: `*.stories.tsx` (for Storybook)

**Important**: All test files must use TypeScript. No JavaScript files are allowed.

### Test Structure

Tests are colocated with the source files they test. Here's an example of the testing structure:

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

For the complete project structure, see [Project Structure](../architecture/project-structure.md).

### Test Organization Pattern

```typescript
describe('EntityName', () => {
  describe('methodName', () => {
    it('should handle specific scenario', () => {
      // Arrange
      // Act
      // Assert
    });
  });
});
```

## 🧪 Testing Types & Examples

### Unit Testing

**What to Test:**

- Business logic in domain entities
- Value objects validation
- Pure utility functions
- Component behavior (not implementation)
- Custom hooks

**Example - Domain Entity Testing:**

```typescript
// src/domains/commerce/entities/product.spec.ts
import { Product } from './product';
import { Result } from '@/domains/shared/types/result';

describe('Product Entity', () => {
  describe('creation', () => {
    it('should create valid product with all required fields', () => {
      const product = Product.create({
        name: 'Besi Hollow 4x4',
        sku: 'BH-4X4-GAL',
        price: 125000,
        unit: 'batang',
        category: 'hollow-steel'
      });

      expect(product.isSuccess).toBe(true);
      expect(product.value?.name).toBe('Besi Hollow 4x4');
    });

    it('should fail when price is negative', () => {
      const product = Product.create({
        name: 'Besi Hollow 4x4',
        sku: 'BH-4X4-GAL',
        price: -1000,
        unit: 'batang',
        category: 'hollow-steel'
      });

      expect(product.isFailure).toBe(true);
      expect(product.error).toContain('Price must be positive');
    });
  });
});
```

**Example - Component Testing:**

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

### Integration Testing

**What to Test:**

- Database operations
- API endpoints
- Service layer interactions
- External API integrations

**Example - Repository Integration Test:**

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

### E2E Testing

**What to Test:**

- Critical user journeys
- Full application workflows
- Cross-browser compatibility
- Mobile responsiveness

**Example - E2E Test:**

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

### Performance Testing

**What to Test:**

- API endpoint response times
- Database query performance
- Component rendering speed
- Search functionality performance
- Bulk operations

**Example - Performance Test:**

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

### Infrastructure Testing

**Health Check Testing:**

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

  it('should report unhealthy on connection failure', async () => {
    const check = new DatabaseHealthCheck({
      connectionString: 'invalid://connection'
    });
    const result: HealthCheckResult = await check.execute();

    expect(result.status).toBe('unhealthy');
    expect(result.error).toBeDefined();
  });
});
```

**Rate Limiting Testing:**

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

**Cache Testing:**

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

  it('should respect TTL', async () => {
    const options: CacheOptions = { ttl: 1 }; // 1 second
    await cache.set('temp:123', 'temporary', options);

    // Value should exist immediately
    expect(await cache.get('temp:123')).toBe('temporary');

    // Wait for expiration
    await new Promise(resolve => setTimeout(resolve, 1100));

    // Value should be gone
    expect(await cache.get('temp:123')).toBeNull();
  });
});
```

**Migration Testing:**

```typescript
// migrations/tests/20240107120000-initial-schema.spec.ts
import { runMigration, rollbackMigration } from '../scripts/migration-runner';
import { testDb } from '../scripts/test-helpers';

describe('Initial Schema Migration', () => {
  beforeEach(async () => {
    await testDb.clean();
  });

  it('should create all required tables', async () => {
    await runMigration('20240107120000-initial-schema');

    const tables = await testDb.getTables();
    expect(tables).toContain('products');
    expect(tables).toContain('users');
    expect(tables).toContain('orders');
  });

  it('should rollback cleanly', async () => {
    await runMigration('20240107120000-initial-schema');
    await rollbackMigration('20240107120000-initial-schema');

    const tables = await testDb.getTables();
    expect(tables).toHaveLength(0);
  });
});
```

## ▶️ Running Tests

### Test Commands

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

# Update visual regression baselines
npm run test:visual:update

# Run performance benchmarks
npm run benchmark

# Run specific benchmark suite
npm run benchmark -- api/product-search

# Compare benchmarks with baseline
npm run benchmark:compare

# Run tests in CI mode
npm run test:ci
```

### Using Makefile Commands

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

## ✨ Writing Good Tests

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

### Common Testing Patterns

#### Testing Validation

```typescript
// src/domains/shared/utils/indonesia/phone-validator.spec.ts
import { IndonesianPhoneNumber } from './phone-validator';

describe('IndonesianPhoneNumber', () => {
  it.each([
    ['+628123456789', true],
    ['08123456789', true],
    ['628123456789', true],
    ['+1234567890', false],
    ['123', false],
  ])('should validate %s as %s', (phone: string, expected: boolean) => {
    expect(IndonesianPhoneNumber.isValid(phone)).toBe(expected);
  });
});
```

#### Testing Async Operations

```typescript
// src/infrastructure/repositories/product-repository.spec.ts
import { ProductRepository } from './product-repository';
import { Product } from '@/domains/commerce/entities/product';

describe('ProductRepository', () => {
  it('should fetch product by ID', async () => {
    const repository = new ProductRepository();

    const product: Product | null = await repository.findById('PROD-001');

    expect(product).toBeDefined();
    expect(product?.id.value).toBe('PROD-001');
  });
});
```

#### Testing with Mocks

```typescript
// src/application/services/order-service.spec.ts
import { OrderService } from './order-service';
import { IEmailService } from '@/infrastructure/integrations/email/types';
import { CreateOrderDTO } from '../dtos/create-order.dto';

describe('OrderService', () => {
  it('should send email after order creation', async () => {
    const mockEmailService: IEmailService = {
      send: jest.fn().mockResolvedValue(true)
    };

    const orderService = new OrderService(mockEmailService);
    const orderData: CreateOrderDTO = {
      customerEmail: 'customer@example.com',
      items: []
    };

    await orderService.createOrder(orderData);

    expect(mockEmailService.send).toHaveBeenCalledWith(
      expect.objectContaining({
        template: 'order-confirmation',
        to: orderData.customerEmail
      })
    );
  });
});
```

## 📊 Test Coverage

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

## 🚀 CI/CD Integration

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

### GitHub Actions Example

```yaml
# .github/workflows/test.yml
name: Test Suite

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run tests with coverage
        run: npm run test:coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## 🐛 Debugging Tests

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

### Debug Mode

```bash
# Enable Jest debug mode
node --inspect-brk node_modules/.bin/jest --runInBand

# Run with verbose output
npm test -- --verbose

# Run single test with debugging
npm test -- --runInBand --detectOpenHandles
```

## ✅ TDD Checklist

Before writing code:

- [ ] Write a failing test
- [ ] Run the test and see it fail
- [ ] Understand why it fails

While writing code:

- [ ] Write minimal code to pass
- [ ] Don't add unnecessary features
- [ ] Run tests frequently

After tests pass:

- [ ] Refactor if needed
- [ ] Ensure all tests still pass
- [ ] Add more test cases
- [ ] Consider edge cases

## 📚 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Test-Driven Development by Example - Kent Beck](https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530)
- [Growing Object-Oriented Software, Guided by Tests](https://www.amazon.com/Growing-Object-Oriented-Software-Guided-Tests/dp/0321503627)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)

## 📝 Changelog

### v2.2 - January 2025

- **Consolidated Guide**: Merged TDD Guide and Testing Strategy into comprehensive Testing Guide
- **Added Infrastructure Testing**: New section covering health checks, rate limiting, caching, and migrations
- **Enhanced TDD Examples**: Added step-by-step TDD workflow with practical calculator example
- **Improved Organization**: Better structure with clear testing types and examples
- **Added Performance Testing**: Benchmarking examples and patterns
- **Updated Commands**: Added Makefile commands and new testing scripts
- **Visual Testing References**: Links to dedicated visual testing guide
- **Added Metadata**: Version and audience information for clarity

### v2.1 - December 2024

- Initial separation of TDD and testing strategies
- Basic testing patterns and examples

### v2.0 - November 2024

- First version with Next.js 15 App Router patterns
- Basic Jest and React Testing Library setup
