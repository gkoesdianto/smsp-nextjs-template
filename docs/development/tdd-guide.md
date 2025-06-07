# Test-Driven Development (TDD) Guide

This guide provides practical guidance for implementing Test-Driven Development in the SMS Perkasa B2B Platform.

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

## TDD Workflow Example

Let's implement a product pricing calculator using TDD:

### Step 1: Red - Write a Failing Test

```typescript
// product-pricing-calculator.test.ts
import { ProductPricingCalculator } from './product-pricing-calculator';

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

Run the test: `npm test product-pricing-calculator.test.ts`

The test fails because `ProductPricingCalculator` doesn't exist yet.

### Step 2: Green - Make the Test Pass

Write the minimal code to make the test pass:

```typescript
// product-pricing-calculator.ts
export class ProductPricingCalculator {
  calculate(params: {
    basePrice: number;
    quantity: number;
    customerType: string;
  }) {
    return {
      unitPrice: params.basePrice,
      totalPrice: params.basePrice * params.quantity,
      discount: 0
    };
  }
}
```

Run the test again - it should pass!

### Step 3: Add More Tests

Now add tests for wholesale pricing:

```typescript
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

```typescript
export class ProductPricingCalculator {
  private readonly WHOLESALE_THRESHOLD = 5000;
  private readonly WHOLESALE_DISCOUNT = 0.05;

  calculate(params: {
    basePrice: number;
    quantity: number;
    customerType: string;
  }) {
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
export class ProductPricingCalculator {
  private readonly pricingTiers = [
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

  private getPricingTier(quantity: number) {
    return this.pricingTiers.find(tier => quantity >= tier.threshold)!;
  }

  private applyDiscount(basePrice: number, discount: number): number {
    return basePrice * (1 - discount);
  }
}

interface PricingParams {
  basePrice: number;
  quantity: number;
  customerType: string;
}

interface PricingResult {
  unitPrice: number;
  totalPrice: number;
  discount: number;
  tierName: string;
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

```typescript
// ProductCard.test.tsx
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

```typescript
// ProductCard.tsx
interface ProductCardProps {
  product: {
    name: string;
    price: number;
    unit: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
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

```typescript
// product.test.ts
import { Product } from './product';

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
// product.ts
import { Result } from '@/shared/result';

export class Product {
  private constructor(
    private readonly props: ProductProps
  ) {}

  static create(props: ProductProps): Result<Product> {
    if (props.price < 0) {
      return Result.fail('Price must be positive');
    }

    if (!props.name || props.name.trim().length === 0) {
      return Result.fail('Product name is required');
    }

    return Result.ok(new Product(props));
  }

  get name(): string { return this.props.name; }
  get sku(): string { return this.props.sku; }
  get price(): number { return this.props.price; }
  get unit(): string { return this.props.unit; }
  get category(): string { return this.props.category; }
}

interface ProductProps {
  name: string;
  sku: string;
  price: number;
  unit: string;
  category: string;
}
```

## Common TDD Patterns

### 1. Testing Validation

```typescript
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

```typescript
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

```typescript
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
- [TDD in TypeScript](https://www.typescriptlang.org/docs/handbook/testing.html)
