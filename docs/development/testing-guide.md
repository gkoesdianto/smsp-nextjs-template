# 🧪 SMS Perkasa Storefront - Testing Guide

This guide covers testing strategies for the SMS Perkasa stateless storefront application. We follow **Test-Driven Development (TDD)** principles with comprehensive testing at all levels.

## 📋 Testing Philosophy

### Core Principles
1. **Write Tests First**: Always write failing tests before implementation
2. **Test Behavior, Not Implementation**: Focus on what components do, not how
3. **Mock External Dependencies**: All API calls should be mocked in tests
4. **Fast and Isolated**: Tests should run quickly and independently
5. **Comprehensive Coverage**: Aim for >80% coverage overall

## 🏗️ Testing Architecture

### Testing Layers
```
┌─────────────────────────────────────┐
│          E2E Tests                  │ ← Critical user journeys
├─────────────────────────────────────┤
│      Visual Regression Tests        │ ← UI consistency (Playwright)
├─────────────────────────────────────┤
│    Integration Tests                │ ← API client behavior
├─────────────────────────────────────┤
│      Component Tests                │ ← React component logic
├─────────────────────────────────────┤
│        Unit Tests                   │ ← Pure functions, utilities
└─────────────────────────────────────┘
```

## 🛠️ Testing Tools

### Primary Tools
- **Jest**: Unit and integration testing
- **React Testing Library**: Component testing
- **Playwright**: E2E and visual regression testing
- **Mock Service Worker (MSW)**: API mocking
- **Storybook**: Component documentation and testing

### Testing Utilities
```typescript
// src/__tests__/helpers/test-utils.ts
import { render } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';

export function renderWithProviders(ui: React.ReactElement, options = {}) {
  return render(
    <MockedProvider mocks={options.mocks || []}>
      {ui}
    </MockedProvider>,
    options
  );
}
```

## 📝 TDD Workflow

### 1. Red Phase - Write Failing Test
```typescript
// product-service.spec.ts
describe('ProductService', () => {
  it('should fetch products with filters', async () => {
    const service = new ProductService(mockClient);
    const products = await service.getProducts({ category: 'steel' });
    expect(products).toHaveLength(10);
    expect(products[0]).toHaveProperty('sku');
  });
});
```

### 2. Green Phase - Make Test Pass
```typescript
// product-service.ts
export class ProductService {
  async getProducts(filters?: ProductFilters) {
    const { data } = await this.client.query({
      query: GET_PRODUCTS,
      variables: { filters }
    });
    return data.products;
  }
}
```

### 3. Refactor Phase - Improve Code
Refactor while keeping tests green. Add error handling, optimize, etc.

## 🔌 API Mocking Strategies

### Mock Service Worker (MSW) Setup
```typescript
// src/__tests__/mocks/handlers.ts
import { graphql } from 'msw';

export const handlers = [
  graphql.query('GetProducts', (req, res, ctx) => {
    return res(
      ctx.data({
        products: [
          {
            id: '1',
            name: 'Steel Beam H-100',
            sku: 'STL-H100',
            pricing: {
              tiers: [
                { minQuantity: 1, price: 1500000 },
                { minQuantity: 100, price: 1400000 }
              ]
            }
          }
        ]
      })
    );
  })
];
```

### Apollo Client Mocking
```typescript
// Component test with mocked queries
const mocks = [
  {
    request: {
      query: GET_PRODUCTS,
      variables: { category: 'steel' }
    },
    result: {
      data: {
        products: mockProducts
      }
    }
  }
];

test('displays products', async () => {
  const { findByText } = renderWithProviders(
    <ProductList category="steel" />,
    { mocks }
  );
  
  expect(await findByText('Steel Beam H-100')).toBeInTheDocument();
});
```

## 🧩 Component Testing

### Testing Patterns
```typescript
// ProductCard.spec.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'Steel Plate 10mm',
    sku: 'PLT-10',
    price: 850000,
    image: '/images/steel-plate.jpg'
  };

  it('should display product information', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Steel Plate 10mm')).toBeInTheDocument();
    expect(screen.getByText('PLT-10')).toBeInTheDocument();
    expect(screen.getByText('Rp 850.000')).toBeInTheDocument();
  });

  it('should handle add to cart click', () => {
    const onAddToCart = jest.fn();
    render(
      <ProductCard 
        product={mockProduct} 
        onAddToCart={onAddToCart} 
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
```

### Testing Hooks
```typescript
// use-auth.spec.ts
import { renderHook, act } from '@testing-library/react';
import { useAuth } from './use-auth';

describe('useAuth', () => {
  it('should handle login', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('user@example.com', 'password');
    });
    
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toHaveProperty('email', 'user@example.com');
  });
});
```

## 🎭 Visual Regression Testing

### Configuration
Visual testing is already configured with Playwright. Tests are in `e2e/visual/`.

### Writing Visual Tests
```typescript
// e2e/visual/product-page-visual.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Product Page Visual Regression', () => {
  test('product detail page screenshot', async ({ page }) => {
    // Mock API response
    await page.route('**/api/products/*', route => {
      route.fulfill({
        status: 200,
        body: JSON.stringify(mockProductData)
      });
    });

    await page.goto('/products/steel-beam-h100');
    
    // Wait for content to load
    await page.waitForSelector('[data-testid="product-details"]');
    
    // Take screenshot
    await expect(page).toHaveScreenshot('product-detail.png');
  });

  test('responsive layouts', async ({ page }) => {
    await page.goto('/products');
    
    // Desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page).toHaveScreenshot('products-desktop.png');
    
    // Mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page).toHaveScreenshot('products-mobile.png');
  });
});
```

### Managing Baselines
```bash
# Update baselines after intentional UI changes
npm run test:visual:update

# Run visual tests in CI
npm run test:visual
```

## 🚀 E2E Testing

### Critical User Journeys
```typescript
// e2e/specs/critical/checkout-flow.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test('complete purchase journey', async ({ page }) => {
    // 1. Browse products
    await page.goto('/products');
    await page.click('[data-testid="product-card"]:first-child');
    
    // 2. Add to cart
    await page.click('button:has-text("Add to Cart")');
    await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1');
    
    // 3. Proceed to checkout
    await page.click('[data-testid="cart-icon"]');
    await page.click('button:has-text("Checkout")');
    
    // 4. Fill shipping info
    await page.fill('[name="address"]', 'Jl. Sudirman No. 1');
    await page.fill('[name="city"]', 'Jakarta');
    
    // 5. Complete order
    await page.click('button:has-text("Place Order")');
    await expect(page).toHaveURL(/\/orders\/confirmation/);
  });
});
```

## 📊 Test Coverage

### Coverage Requirements
- **Overall**: Minimum 80%
- **Domain Layer**: 90%+ (business logic)
- **Components**: 80%+ (UI logic)
- **Utilities**: 100% (pure functions)

### Running Coverage Reports
```bash
# Generate coverage report
npm run test:coverage

# View HTML report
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
      statements: 80
    },
    './src/domains/': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90
    }
  }
};
```

## 🎯 Testing Best Practices

### Do's ✅
- Write tests before code (TDD)
- Test user behavior, not implementation
- Use descriptive test names
- Keep tests simple and focused
- Mock all external dependencies
- Use data-testid for E2E selectors
- Maintain visual regression baselines

### Don'ts ❌
- Don't test implementation details
- Don't make real API calls in tests
- Don't use random/time-based data
- Don't skip failing tests
- Don't test third-party libraries
- Don't use CSS selectors in E2E tests

## 🔧 Debugging Tests

### Jest Debugging
```bash
# Run specific test file
npm test -- product-service.spec.ts

# Run tests matching pattern
npm test -- --testNamePattern="should fetch products"

# Debug in VS Code
# Add breakpoint and use Jest: Debug option
```

### Playwright Debugging
```bash
# Run in headed mode
npm run test:e2e:headed

# Debug specific test
npx playwright test --debug checkout-flow.spec.ts

# Use Playwright Inspector
PWDEBUG=1 npm run test:e2e
```

## 📚 Testing Patterns

### Testing Async Operations
```typescript
// Testing loading states
it('should show loading state', async () => {
  const { getByTestId } = render(<ProductList />);
  expect(getByTestId('loading-spinner')).toBeInTheDocument();
  
  await waitFor(() => {
    expect(getByTestId('product-grid')).toBeInTheDocument();
  });
});
```

### Testing Error States
```typescript
// Mock error response
const errorMock = {
  request: { query: GET_PRODUCTS },
  error: new Error('Failed to fetch products')
};

it('should display error message', async () => {
  const { findByText } = renderWithProviders(
    <ProductList />,
    { mocks: [errorMock] }
  );
  
  expect(await findByText(/failed to load products/i)).toBeInTheDocument();
});
```

### Testing User Interactions
```typescript
it('should filter products by category', async () => {
  const { getByRole, findByText } = render(<ProductCatalog />);
  
  const filterButton = getByRole('button', { name: /steel plates/i });
  fireEvent.click(filterButton);
  
  expect(await findByText('Steel Plate 10mm')).toBeInTheDocument();
  expect(queryByText('Steel Beam H-100')).not.toBeInTheDocument();
});
```

## 🚨 Common Testing Pitfalls

### 1. Testing Implementation
```typescript
// ❌ Bad - Testing implementation
expect(component.state.isLoading).toBe(true);

// ✅ Good - Testing behavior
expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
```

### 2. Not Waiting for Async
```typescript
// ❌ Bad - Not waiting
fireEvent.click(submitButton);
expect(screen.getByText('Success')).toBeInTheDocument();

// ✅ Good - Proper waiting
fireEvent.click(submitButton);
expect(await screen.findByText('Success')).toBeInTheDocument();
```

### 3. Overusing Mocks
```typescript
// ❌ Bad - Mocking everything
jest.mock('./utils/format-currency');

// ✅ Good - Test actual behavior
import { formatCurrency } from './utils/format-currency';
expect(formatCurrency(1000000)).toBe('Rp 1.000.000');
```

## 📈 Continuous Improvement

### Test Metrics to Track
- Coverage percentage trends
- Test execution time
- Flaky test frequency
- Visual regression catch rate

### Regular Reviews
- Weekly: Review new test patterns
- Monthly: Analyze coverage reports
- Quarterly: Update testing strategies

## 🎓 Learning Resources

- [Testing Library Docs](https://testing-library.com/)
- [Jest Documentation](https://jestjs.io/)
- [Playwright Guides](https://playwright.dev/docs/intro)
- [MSW Documentation](https://mswjs.io/)
- Internal: Review existing test files for patterns