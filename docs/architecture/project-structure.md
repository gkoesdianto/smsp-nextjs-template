# 📁 SMS Perkasa Storefront - Project Structure v3.0

This document outlines the production-ready directory structure for the SMS Perkasa B2B storefront application. This structure is optimized for a **stateless storefront** that consumes backend APIs, following Test-Driven Development (TDD), Domain-Driven Design (DDD), and 12-factor app methodology.

**Version**: 3.0
**Last Updated**: January 2025
**Architecture**: Stateless Storefront consuming Backend APIs

## 🚀 Key Architecture Principles

1. **Stateless Frontend**: No local business data storage - all data from APIs
2. **API-First Design**: All business logic resides in backend services
3. **Cache-Only Storage**: Redis for sessions and API response caching only
4. **Test-Driven Development**: Write tests first, then implementation
5. **Domain-Driven Design**: Clear domain boundaries in frontend code
6. **12-Factor Compliance**: Built for cloud deployment and scalability

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Naming Conventions](#naming-conventions)
- [Complete Directory Structure](#complete-directory-structure)
- [Development Commands](#development-commands)
- [Test-Driven Development Guidelines](#test-driven-development-guidelines)
- [API Integration Patterns](#api-integration-patterns)
- [Caching Strategy](#caching-strategy)
- [Key Technologies](#key-technologies)
- [Configuration Structure](#configuration-structure)
- [Deployment](#deployment)

## 🏗️ Architecture Overview

### Storefront Components
- **Frontend**: Next.js 15 with App Router
- **State Management**: Zustand for lightweight client state
- **Data Fetching**: Apollo Client for GraphQL APIs
- **Caching**: Redis for sessions and API responses
- **Search**: Meilisearch integration (no local indexing)
- **Storage**: No local database - all data from APIs

### Backend Services (Consumed by Storefront)
- Product Service: Catalog, specifications, pricing
- Inventory Service: Real-time stock availability
- User Service: Authentication and authorization
- Order Service: Order placement and tracking
- Payment Service: Payment processing
- Content Service: CMS for static content
- Search Service: Meilisearch for product search

## 📝 Naming Conventions

- **Files**: kebab-case (e.g., `product-service.ts`)
- **Test Files**: `.spec.ts` suffix (e.g., `product-service.spec.ts`)
- **Story Files**: `.stories.tsx` suffix
- **Components**: PascalCase folders (e.g., `ProductCard/`)
- **Feature Flags**: camelCase (e.g., `productCatalog`)

## 🗂️ Complete Directory Structure

```bash
smsp-storefront/
├── .github/                        # GitHub Actions and templates
│   ├── workflows/
│   │   ├── ci.yml                 # Continuous Integration
│   │   ├── cd-staging.yml         # Deploy to staging
│   │   ├── cd-production.yml      # Deploy to production
│   │   └── visual-regression.yml  # Visual regression tests
│   └── CODEOWNERS
│
├── .digitalocean/                  # DigitalOcean deployment configs
│   ├── app.yaml                   # App Platform specification
│   └── deploy.template.yaml       # Deployment template
│
├── .storybook/                     # Storybook configuration
│   ├── main.ts
│   ├── preview.ts
│   └── public/
│
├── .playwright/                    # Visual testing baselines
│   └── screenshots/
│       ├── desktop/
│       ├── tablet/
│       └── mobile/
│
├── config/                         # Configuration
│   ├── constants/
│   │   ├── api.ts                 # API endpoints
│   │   ├── company.ts             # Company constants
│   │   └── indonesia.ts           # Indonesian-specific
│   ├── environment/
│   │   └── schema.ts              # Env validation (Zod)
│   ├── features/                  # Feature flags
│   │   ├── index.ts
│   │   ├── commerce.ts
│   │   ├── accounts.ts
│   │   ├── content.ts
│   │   ├── marketing.ts
│   │   ├── support.ts
│   │   └── experimental.ts
│   └── index.ts
│
├── public/                         # Static assets (CDN-ready)
│   ├── icons/
│   ├── images/
│   │   └── placeholders/
│   ├── documents/
│   └── locales/                   # i18n translations
│       ├── id/
│       └── en/
│
├── src/
│   ├── app/                       # Next.js App Router pages
│   │   ├── (public)/              # Public routes
│   │   │   ├── page.tsx           # Homepage
│   │   │   ├── products/
│   │   │   ├── about/
│   │   │   └── contact/
│   │   ├── (auth)/                # Authenticated routes
│   │   │   ├── account/
│   │   │   ├── orders/
│   │   │   └── cart/
│   │   ├── api/                   # API routes (minimal)
│   │   │   └── health/            # Health checks
│   │   ├── layout.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   │
│   ├── domains/                   # Domain layer (DDD)
│   │   ├── account/               # Account domain
│   │   │   ├── types/             # TypeScript types
│   │   │   ├── services/          # Domain services
│   │   │   │   ├── auth-service.ts
│   │   │   │   └── auth-service.spec.ts
│   │   │   └── value-objects/    # Domain value objects
│   │   │
│   │   ├── commerce/              # Commerce domain
│   │   │   ├── types/
│   │   │   ├── services/
│   │   │   │   ├── product-service.ts
│   │   │   │   ├── product-service.spec.ts
│   │   │   │   ├── cart-service.ts
│   │   │   │   └── cart-service.spec.ts
│   │   │   └── value-objects/
│   │   │
│   │   ├── logistics/             # Logistics domain
│   │   ├── marketing/             # Marketing domain
│   │   ├── support/               # Support domain
│   │   └── shared/                # Shared utilities
│   │       └── utils/
│   │           └── indonesia/     # Indonesian utilities
│   │               ├── format-currency.ts
│   │               ├── format-currency.spec.ts
│   │               └── validate-npwp.ts
│   │
│   ├── application/               # Use cases / orchestration
│   │   ├── commerce/
│   │   │   ├── browse-products.ts
│   │   │   ├── browse-products.spec.ts
│   │   │   ├── add-to-cart.ts
│   │   │   └── add-to-cart.spec.ts
│   │   └── [other domains]/
│   │
│   ├── infrastructure/            # External integrations
│   │   ├── api/                   # API clients
│   │   │   ├── graphql/
│   │   │   │   ├── client.ts      # Apollo Client setup
│   │   │   │   ├── queries/       # GraphQL queries
│   │   │   │   └── mutations/     # GraphQL mutations
│   │   │   └── rest/              # REST fallbacks
│   │   │
│   │   ├── cache/                 # Caching layer
│   │   │   ├── redis-client.ts
│   │   │   ├── cache-strategies.ts
│   │   │   └── cache-strategies.spec.ts
│   │   │
│   │   ├── search/                # Search integration
│   │   │   └── meilisearch/
│   │   │       ├── client.ts
│   │   │       └── client.spec.ts
│   │   │
│   │   ├── auth/                  # Auth infrastructure
│   │   │   ├── jwt-handler.ts
│   │   │   └── session-manager.ts
│   │   │
│   │   └── monitoring/            # Monitoring/Analytics
│   │       ├── sentry.ts
│   │       └── analytics.ts
│   │
│   └── presentation/              # UI Layer
│       ├── components/            # React Components
│       │   ├── features/          # Feature-specific
│       │   │   ├── commerce/
│       │   │   │   ├── ProductCard/
│       │   │   │   ├── ProductGrid/
│       │   │   │   └── CartDrawer/
│       │   │   └── [other domains]/
│       │   ├── shared/            # Shared components
│       │   └── ui/                # Base UI (shadcn)
│       │
│       ├── layouts/               # Layout components
│       │   ├── MainLayout/
│       │   └── CheckoutLayout/
│       │
│       ├── hooks/                 # React hooks
│       │   ├── use-auth.ts
│       │   ├── use-auth.spec.ts
│       │   └── use-api.ts
│       │
│       └── providers/             # React providers
│           ├── auth-provider.tsx
│           └── theme-provider.tsx
│
├── e2e/                           # E2E tests (Playwright)
│   ├── fixtures/
│   ├── specs/
│   │   ├── critical/              # Must-pass tests
│   │   ├── commerce/              # Commerce flows
│   │   └── smoke/                 # Quick tests
│   └── visual/                    # Visual regression
│       └── homepage-visual.spec.ts
│
├── scripts/                       # Utility scripts
│   ├── test/
│   └── deploy/
│
├── docs/                          # Documentation
│   ├── architecture/
│   ├── development/
│   └── deployment/
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── jest.config.js
├── playwright.config.ts
├── .env.example                   # Environment template
└── README.md
```

## 🛠️ Development Commands

```bash
# Development
npm run dev                        # Start dev server
npm run build                      # Build for production
npm start                          # Run production build

# Testing
npm test                           # Run all tests
npm run test:watch                 # TDD watch mode
npm run test:coverage              # Coverage report
npm run test:e2e                   # Playwright E2E tests
npm run test:visual                # Visual regression tests
npm run test:visual:update         # Update baselines

# Code Quality
npm run lint                       # ESLint
npm run typecheck                  # TypeScript check
npm run storybook                  # Component docs

# Documentation
npm run docs:check-sync            # Verify docs consistency
```

## 🧪 Test-Driven Development Guidelines

### TDD Workflow
1. **Red**: Write failing test first
2. **Green**: Write minimal code to pass
3. **Refactor**: Improve while keeping tests green

### Testing Structure
- Unit tests colocated with source (`.spec.ts`)
- Integration tests for API interactions
- E2E tests for critical user journeys
- Visual regression for UI consistency

### What to Test
- **Domain Layer**: Business logic and validations
- **Application Layer**: Use case orchestration
- **Infrastructure Layer**: API client behavior (with mocks)
- **Presentation Layer**: Component behavior and accessibility

## 🔌 API Integration Patterns

### GraphQL First Approach
```typescript
// infrastructure/api/graphql/queries/products.ts
export const GET_PRODUCTS = gql`
  query GetProducts($filters: ProductFilters) {
    products(filters: $filters) {
      id
      name
      sku
      pricing {
        tiers {
          minQuantity
          price
        }
      }
      availability {
        inStock
        quantity
      }
    }
  }
`;
```

### Service Layer Pattern
```typescript
// domains/commerce/services/product-service.ts
export class ProductService {
  constructor(private apiClient: ApolloClient) {}
  
  async getProducts(filters?: ProductFilters) {
    const { data } = await this.apiClient.query({
      query: GET_PRODUCTS,
      variables: { filters }
    });
    return data.products;
  }
}
```

### Error Handling
- Graceful degradation for API failures
- Cached data fallback
- User-friendly error messages
- Retry mechanisms with exponential backoff

## 💾 Caching Strategy

### Redis Caching Layers
1. **Session Storage**: User sessions and auth tokens
2. **API Response Cache**: Product data, inventory status
3. **Search Results**: Meilisearch query results
4. **Temporary Data**: Shopping cart for anonymous users

### Cache Patterns
```typescript
// infrastructure/cache/cache-strategies.ts
export const cacheStrategies = {
  products: {
    ttl: 300, // 5 minutes
    tags: ['products'],
    staleWhileRevalidate: true
  },
  inventory: {
    ttl: 60, // 1 minute
    tags: ['inventory'],
    invalidateOn: ['order-placed']
  }
};
```

### Browser Caching
- Service Worker for offline support
- LocalStorage for user preferences
- SessionStorage for temporary UI state

## 💻 Key Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5.x
- **UI Library**: React 18
- **Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Data Fetching**: Apollo Client (GraphQL)
- **Testing**: Jest, React Testing Library, Playwright
- **Documentation**: Storybook

## ⚙️ Configuration Structure

### Environment Variables
```bash
# Required for MVP
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://smsperkasa.com
NEXT_PUBLIC_API_URL=https://api.smsperkasa.com
APP_SECRET=[32+ char secret]
REDIS_URL=redis://...
SENDGRID_API_KEY=...

# Search (Phase 2)
MEILISEARCH_HOST=https://search.smsperkasa.com
NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY=...

# Monitoring (Recommended)
SENTRY_DSN=...
GOOGLE_ANALYTICS_ID=...
```

### Feature Flags
```typescript
// config/features/commerce.ts
export const COMMERCE_FEATURES = {
  productCatalog: true,    // Phase 1
  shoppingCart: false,     // Phase 4
  checkout: false,         // Phase 4
  advancedSearch: false,   // Phase 2
};
```

## 🚀 Deployment

### DigitalOcean App Platform
- **Region**: Singapore (SGP1)
- **Services**:
  - App: Next.js application
  - Redis: Managed Redis for caching
  - CDN: Spaces with CDN for assets
- **No Database**: Stateless deployment

### 12-Factor Compliance
1. **Codebase**: Single repo, multiple deploys
2. **Dependencies**: Explicit in package.json
3. **Config**: Environment variables
4. **Backing Services**: Redis as attached resource
5. **Build/Release/Run**: Docker-based
6. **Processes**: Stateless application
7. **Port Binding**: Self-contained server
8. **Concurrency**: Horizontal scaling
9. **Disposability**: Fast startup/shutdown
10. **Dev/Prod Parity**: Docker consistency
11. **Logs**: Structured to stdout
12. **Admin**: Scripts in scripts/ directory

## 📊 Summary

This structure ensures:
- **Stateless Architecture**: No local data storage
- **API-First Design**: Clean separation of concerns
- **Performance**: Effective caching strategies
- **Testability**: TDD with comprehensive testing
- **Scalability**: Ready for horizontal scaling
- **Indonesian Market**: Localized utilities
- **Developer Experience**: Clear, consistent patterns