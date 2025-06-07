# Test-Driven Development (TDD) Guide

This guide provides practical guidance for implementing Test-Driven Development in the SMS Perkasa B2B Platform.

**Last Updated**: January 2025 (v2.1 - Updated for new test naming conventions and infrastructure)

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

- **Unit Tests**: Use `.spec.js` suffix, colocated with source files
- **Performance Tests**: Use `.bench.js` suffix for benchmark tests
- **Visual Tests**: Use `.spec.js` suffix in the `e2e/visual/` directory
- **Integration Tests**: Use `.spec.js` suffix in `__tests__/` directories

## TDD Workflow Example

Let's implement a product pricing calculator using TDD:

### Step 1: Red - Write a Failing Test

```javascript
// product-pricing-calculator.spec.js
const { ProductPricingCalculator } = require('./product-pricing-calculator');

describe('ProductPricingCalculator', () => {
  it('should calculate price for retail quantity', () => {
    const calculator = new ProductPricingCalculator();
    const result = calculator.calculate({
      basePrice: 100000,
      quantity: 500, // 500 kg
      customerType: 'retail'
    });

    expect(result.unitPrice).toBe(100000);
    expect(result.totalPrice).toBe(50000000);
    expect(result.discount).toBe(0);
  });
});
```

Run the test: `npm test product-pricing-calculator.spec.js`

The test fails because `ProductPricingCalculator` doesn't exist yet.

### Step 2: Green - Make the Test Pass

Write the minimal code to make the test pass:

```javascript
// product-pricing-calculator.js
class ProductPricingCalculator {
  calculate(params) {
    return {
      unitPrice: params.basePrice,
      totalPrice: params.basePrice * params.quantity,
      discount: 0
    };
  }
}

module.exports = { ProductPricingCalculator };
```

Run the test again - it should pass!

### Step 3: Add More Tests

Now add tests for wholesale pricing:

```javascript
it('should apply 5% discount for wholesale quantity', () => {
  const calculator = new ProductPricingCalculator();
  const result = calculator.calculate({
    basePrice: 100000,
    quantity: 5000, // 5 tons
    customerType: 'wholesale'
  });

  expect(result.unitPrice).toBe(95000); // 5% discount
  expect(result.totalPrice).toBe(475000000);
  expect(result.discount).toBe(5);
});
```

### Step 4: Implement Wholesale Logic

```javascript
class ProductPricingCalculator {
  constructor() {
    this.WHOLESALE_THRESHOLD = 5000;
    this.WHOLESALE_DISCOUNT = 0.05;
  }

  calculate(params) {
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

module.exports = { ProductPricingCalculator };
```

### Step 5: Refactor

Now that tests are passing, refactor for better code:

```javascript
class ProductPricingCalculator {
  constructor() {
    this.pricingTiers = [
      { threshold: 20000, discount: 0.10, name: 'bulk' },
      { threshold: 5000, discount: 0.05, name: 'wholesale' },
      { threshold: 0, discount: 0, name: 'retail' }
    ];
  }

  calculate(params) {
    const tier = this.getPricingTier(params.quantity);
    const unitPrice = this.applyDiscount(params.basePrice, tier.discount);

    return {
      unitPrice,
      totalPrice: unitPrice * params.quantity,
      discount: tier.discount * 100,
      tierName: tier.name
    };
  }

  getPricingTier(quantity) {
    return this.pricingTiers.find(tier => quantity >= tier.threshold);
  }

  applyDiscount(basePrice, discount) {
    return basePrice * (1 - discount);
  }
}

module.exports = { ProductPricingCalculator };
```

## TDD Best Practices

### 1. Start Small

Begin with the simplest test case and gradually add complexity.

### 2. One Assertion Per Test

```javascript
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

```javascript
// ❌ Bad - Testing implementation details
it('should call calculateDiscount method', () => {
  const spy = jest.spyOn(calculator, 'calculateDiscount');
  calculator.calculate({ basePrice: 100000, quantity: 5000 });
  expect(spy).toHaveBeenCalled();
});

// ✅ Good - Testing behavior
it('should apply discount for bulk orders', () => {
  const result = calculator.calculate({ basePrice: 100000, quantity: 5000 });
  expect(result.discount).toBeGreaterThan(0);
});
```

### 4. Use Descriptive Test Names

```javascript
// ❌ Bad
it('should work', () => {});
it('test case 1', () => {});

// ✅ Good
it('should return zero discount for orders below retail threshold', () => {});
it('should throw error when quantity is negative', () => {});
```

### 5. Follow AAA Pattern

```javascript
it('should calculate bulk pricing for large orders', () => {
  // Arrange
  const calculator = new ProductPricingCalculator();
  const bulkOrder = {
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

```javascript
// ProductCard.spec.js
import { render, screen } from '@testing-library/react';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  it('should display product name and price', () => {
    const product = {
      name: 'Besi Beton 10mm',
      price: 85000,
      unit: 'batang'
    };

    render(<ProductCard product={product} />);

    expect(screen.getByText('Besi Beton 10mm')).toBeInTheDocument();
    expect(screen.getByText('Rp 85.000')).toBeInTheDocument();
    expect(screen.getByText('/batang')).toBeInTheDocument();
  });
});
```

### Step 2: Implement Component

```javascript
// ProductCard.js
export function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>
        Rp {product.price.toLocaleString('id-ID')}
        <span>/{product.unit}</span>
      </p>
    </div>
  );
}
```

## TDD with Domain Entities

### Step 1: Define Entity Behavior

```javascript
// product.spec.js
const { Product } = require('./product');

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

```javascript
// product.js
const { Result } = require('@/shared/result');

class Product {
  constructor(props) {
    this.props = props;
  }

  static create(props) {
    if (props.price < 0) {
      return Result.fail('Price must be positive');
    }

    if (!props.name || props.name.trim().length === 0) {
      return Result.fail('Product name is required');
    }

    return Result.ok(new Product(props));
  }

  get name() { return this.props.name; }
  get sku() { return this.props.sku; }
  get price() { return this.props.price; }
  get unit() { return this.props.unit; }
  get category() { return this.props.category; }
}

module.exports = { Product };
```

## Common TDD Patterns

### 1. Testing Validation

```javascript
describe('IndonesianPhoneNumber', () => {
  it.each([
    ['+628123456789', true],
    ['08123456789', true],
    ['628123456789', true],
    ['+1234567890', false],
    ['123', false],
  ])('should validate %s as %s', (phone, expected) => {
    expect(IndonesianPhoneNumber.isValid(phone)).toBe(expected);
  });
});
```

### 2. Testing Async Operations

```javascript
describe('ProductRepository', () => {
  it('should fetch product by ID', async () => {
    const repository = new ProductRepository();

    const product = await repository.findById('PROD-001');

    expect(product).toBeDefined();
    expect(product?.id).toBe('PROD-001');
  });
});
```

### 3. Testing with Mocks

```javascript
describe('OrderService', () => {
  it('should send email after order creation', async () => {
    const mockEmailService = {
      send: jest.fn().mockResolvedValue(true)
    };

    const orderService = new OrderService(mockEmailService);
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

Performance tests use the `.bench.js` suffix and are located in the `benchmarks/` directory:

```javascript
// benchmarks/suites/api/product-search.bench.js
const { ProductSearchService } = require('@/services/product-search');
const { benchmark } = require('@/benchmarks/helpers');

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

```javascript
// src/health/checks/database-check.spec.js
const { DatabaseHealthCheck } = require('./database-check');

describe('DatabaseHealthCheck', () => {
  it('should report healthy when database is accessible', async () => {
    const check = new DatabaseHealthCheck();
    const result = await check.execute();
    
    expect(result.status).toBe('healthy');
    expect(result.latency).toBeLessThan(100);
  });

  it('should report unhealthy on connection failure', async () => {
    const check = new DatabaseHealthCheck({
      connectionString: 'invalid://connection'
    });
    const result = await check.execute();
    
    expect(result.status).toBe('unhealthy');
    expect(result.error).toBeDefined();
  });
});
```

### Rate Limiting Testing

```javascript
// src/infrastructure/rate-limiting/strategies/token-bucket.spec.js
const { TokenBucket } = require('./token-bucket');

describe('TokenBucket', () => {
  it('should allow requests within rate limit', () => {
    const bucket = new TokenBucket({ 
      capacity: 10, 
      refillRate: 2 // 2 tokens per second 
    });
    
    for (let i = 0; i < 10; i++) {
      expect(bucket.consume()).toBe(true);
    }
    
    // 11th request should fail
    expect(bucket.consume()).toBe(false);
  });
});
```

### Cache Testing

```javascript
// src/infrastructure/cache/providers/redis/redis-cache.spec.js
const { RedisCache } = require('./redis-cache');

describe('RedisCache', () => {
  let cache;
  
  beforeEach(() => {
    cache = new RedisCache({ mock: true });
  });
  
  it('should store and retrieve values', async () => {
    await cache.set('product:123', { name: 'Steel Bar', price: 85000 });
    const value = await cache.get('product:123');
    
    expect(value).toEqual({ name: 'Steel Bar', price: 85000 });
  });
  
  it('should respect TTL', async () => {
    await cache.set('temp:123', 'temporary', { ttl: 1 }); // 1 second
    
    // Value should exist immediately
    expect(await cache.get('temp:123')).toBe('temporary');
    
    // Wait for expiration
    await new Promise(resolve => setTimeout(resolve, 1100));
    
    // Value should be gone
    expect(await cache.get('temp:123')).toBeNull();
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
