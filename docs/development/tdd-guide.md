# Test-Driven Development (TDD) Guide

This guide provides practical guidance for implementing Test-Driven Development in the SMS Perkasa B2B Platform v2.2.

**Last Updated**: January 2025 (v2.2 - Updated for TypeScript, enhanced testing infrastructure, and visual regression testing)

## What is TDD?

Test-Driven Development is a software development approach where tests are written before the actual code. The process follows a simple cycle:

1. **Red** - Write a failing test
2. **Green** - Write minimal code to make the test pass
3. **Refactor** - Improve the code while keeping tests green

## Why TDD?

- **Better Design**: Writing tests first forces you to think about the interface before implementation
- **Confidence**: Every line of code is covered by tests
- **Documentation**: Tests serve as living documentation
- **Refactoring Safety**: Changes can be made confidently
- **Fewer Bugs**: Issues are caught early in development

## Test Naming Conventions

- **Unit Tests**: Use `.spec.ts` or `.spec.tsx` suffix, colocated with source files
- **Performance Tests**: Use `.bench.ts` suffix for benchmark tests
- **Visual Tests**: Use `.spec.ts` suffix in the `e2e/visual/` directory
- **Integration Tests**: Use `.spec.ts` suffix in `__tests__/` directories
- **Story Files**: Use `.stories.tsx` suffix for Storybook stories

**Important**: All test files must use TypeScript. No JavaScript files are allowed in the codebase.

## TDD Workflow Example

Let's implement a product pricing calculator using TDD:

### Step 1: Red - Write a Failing Test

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

### Step 2: Green - Make the Test Pass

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

// src/domains/commerce/types/index.ts
export interface PricingParams {
  basePrice: number;
  quantity: number;
  customerType: 'retail' | 'wholesale' | 'distributor';
}

export interface PricingResult {
  unitPrice: number;
  totalPrice: number;
  discount: number;
  tierName?: string;
}
```

Run the test again - it should pass!

### Step 3: Add More Tests

Now add tests for wholesale pricing:

```typescript
it('should apply 5% discount for wholesale quantity', () => {
  const calculator = new ProductPricingCalculator();
  const params: PricingParams = {
    basePrice: 100000,
    quantity: 5000, // 5 tons
    customerType: 'wholesale'
  };
  
  const result = calculator.calculate(params);

  expect(result.unitPrice).toBe(95000); // 5% discount
  expect(result.totalPrice).toBe(475000000);
  expect(result.discount).toBe(5);
});
```

### Step 4: Implement Wholesale Logic

```typescript
export class ProductPricingCalculator {
  private readonly WHOLESALE_THRESHOLD = 5000;
  private readonly WHOLESALE_DISCOUNT = 0.05;

  calculate(params: PricingParams): PricingResult {
    let discount = 0;
    let unitPrice = params.basePrice;

    if (params.quantity >= this.WHOLESALE_THRESHOLD) {
      discount = this.WHOLESALE_DISCOUNT;
      unitPrice = params.basePrice * (1 - discount);
    }

    return {
      unitPrice,
      totalPrice: unitPrice * params.quantity,
      discount: discount * 100
    };
  }
}
```

### Step 5: Refactor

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

## TDD Best Practices

### 1. Start Small

Begin with the simplest test case and gradually add complexity.

### 2. One Assertion Per Test

```typescript
// ❌ Bad - Multiple assertions testing different things
it('should validate and format price', () => {
  expect(validatePrice(-100)).toBe(false);
  expect(formatPrice(100000)).toBe('Rp 100.000');
});

// ✅ Good - Separate tests
it('should reject negative prices', () => {
  expect(validatePrice(-100)).toBe(false);
});

it('should format price with currency symbol', () => {
  expect(formatPrice(100000)).toBe('Rp 100.000');
});
```

### 3. Test Behavior, Not Implementation

```typescript
// ❌ Bad - Testing implementation details
it('should call calculateDiscount method', () => {
  const spy = jest.spyOn(calculator, 'calculateDiscount');
  calculator.calculate({ basePrice: 100000, quantity: 5000, customerType: 'wholesale' });
  expect(spy).toHaveBeenCalled();
});

// ✅ Good - Testing behavior
it('should apply discount for bulk orders', () => {
  const result = calculator.calculate({ 
    basePrice: 100000, 
    quantity: 5000, 
    customerType: 'wholesale' 
  });
  expect(result.discount).toBeGreaterThan(0);
});
```

### 4. Use Descriptive Test Names

```typescript
// ❌ Bad
it('should work', () => {});
it('test case 1', () => {});

// ✅ Good
it('should return zero discount for orders below retail threshold', () => {});
it('should throw error when quantity is negative', () => {});
```

### 5. Follow AAA Pattern

```typescript
it('should calculate bulk pricing for large orders', () => {
  // Arrange
  const calculator = new ProductPricingCalculator();
  const bulkOrder: PricingParams = {
    basePrice: 85000,
    quantity: 25000,
    customerType: 'distributor'
  };

  // Act
  const result = calculator.calculate(bulkOrder);

  // Assert
  expect(result.discount).toBe(10);
  expect(result.tierName).toBe('bulk');
});
```

## TDD with React Components

### Step 1: Test First

```typescript
// src/presentation/components/features/commerce/ProductCard/ProductCard.spec.tsx
import { render, screen } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import { Product } from '@/domains/commerce/entities/product';

describe('ProductCard', () => {
  it('should display product name and price', () => {
    const product: Product = {
      id: 'PROD-001',
      name: 'Besi Beton 10mm',
      price: 85000,
      unit: 'batang',
      sku: 'BB-10MM',
      category: 'steel-bars'
    };

    render(<ProductCard product={product} />);

    expect(screen.getByText('Besi Beton 10mm')).toBeInTheDocument();
    expect(screen.getByText('Rp 85.000')).toBeInTheDocument();
    expect(screen.getByText('/batang')).toBeInTheDocument();
  });
});
```

### Step 2: Implement Component

```typescript
// src/presentation/components/features/commerce/ProductCard/ProductCard.tsx
import { Product } from '@/domains/commerce/entities/product';
import { formatCurrency } from '@/domains/shared/utils/indonesia';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>
        {formatCurrency(product.price)}
        <span>/{product.unit}</span>
      </p>
    </div>
  );
}
```

## TDD with Domain Entities

### Step 1: Define Entity Behavior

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

### Step 2: Implement Entity

```typescript
// src/domains/commerce/entities/product.ts
import { Result } from '@/domains/shared/types/result';
import { Entity } from '@/domains/shared/types/entity';
import { ProductId } from '../value-objects/product-id';

interface ProductProps {
  name: string;
  sku: string;
  price: number;
  unit: string;
  category: string;
}

export class Product extends Entity<ProductProps> {
  private constructor(props: ProductProps, id?: ProductId) {
    super(props, id);
  }

  static create(props: ProductProps, id?: ProductId): Result<Product> {
    if (props.price < 0) {
      return Result.fail<Product>('Price must be positive');
    }

    if (!props.name || props.name.trim().length === 0) {
      return Result.fail<Product>('Product name is required');
    }

    return Result.ok<Product>(new Product(props, id));
  }

  get name(): string { return this.props.name; }
  get sku(): string { return this.props.sku; }
  get price(): number { return this.props.price; }
  get unit(): string { return this.props.unit; }
  get category(): string { return this.props.category; }
}
```

## Common TDD Patterns

### 1. Testing Validation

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

### 2. Testing Async Operations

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

### 3. Testing with Mocks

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

## Performance Testing with TDD

### Writing Performance Benchmarks

Performance tests use the `.bench.ts` suffix and are located in the `benchmarks/` directory:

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

### Running Performance Tests

```bash
# Run all benchmarks
npm run benchmark

# Run specific benchmark suite
npm run benchmark -- api/product-search

# Compare with baseline
npm run benchmark:compare
```

## Testing Infrastructure Components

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

## Visual Testing with Playwright

### Writing Visual Regression Tests

```typescript
// e2e/visual/homepage.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Homepage Visual Regression', () => {
  test('desktop view', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    await expect(page).toHaveScreenshot('homepage-desktop.png');
  });
  
  test('mobile view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    await expect(page).toHaveScreenshot('homepage-mobile.png');
  });
});
```

### Component Visual Testing

```typescript
// e2e/visual/product-card.spec.ts
import { test, expect } from '@playwright/test';

test.describe('ProductCard Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/storybook/iframe.html?id=components-commerce-productcard--default');
  });
  
  test('default state', async ({ page }) => {
    await expect(page).toHaveScreenshot('product-card-default.png');
  });
  
  test('hover state', async ({ page }) => {
    await page.hover('.product-card');
    await expect(page).toHaveScreenshot('product-card-hover.png');
  });
});
```

## Database Migration Testing

### Testing Migration Scripts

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

## TDD Checklist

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

## Resources

- [Test-Driven Development by Example - Kent Beck](https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530)
- [Growing Object-Oriented Software, Guided by Tests](https://www.amazon.com/Growing-Object-Oriented-Software-Guided-Tests/dp/0321503627)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
