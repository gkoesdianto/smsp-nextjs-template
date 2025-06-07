# SMS Perkasa B2B E-commerce Platform - Setup Documentation v2.2

## Overview

This document describes the project setup for the SMS Perkasa B2B e-commerce platform v2.2, a production-ready Next.js 15 application following Domain-Driven Design (DDD) principles with Test-Driven Development (TDD) practices.

## Version 2.2 Enhancements

- **Enhanced Presentation Layer**: Added layouts and pages sections for better component organization
- **Improved Testing Standards**: Standardized `.spec.ts` naming convention
- **Production Infrastructure**: Health checks, rate limiting, caching, and database migrations
- **Performance Monitoring**: Benchmark testing framework
- **Visual Testing**: Playwright visual regression and Storybook integration

## Project Structure

### Domain-Driven Design Architecture (v2.2)

The project implements DDD with clear separation of concerns and enhanced production-ready structure:

```txt
src/
├── app/                      # Next.js App Router pages
├── __tests__/                # Integration tests
├── health/                   # Health check endpoints (v2.1)
│   ├── checks/              # Individual health checks
│   ├── readiness-probe.ts   # Kubernetes readiness
│   └── liveness-probe.ts    # Kubernetes liveness
├── domains/                  # Domain layer - pure business logic
│   ├── account/             # User management, authentication, company accounts
│   ├── commerce/            # Products, orders, quotes, shopping cart
│   ├── approval/            # Workflows, budgets, multi-user approvals
│   ├── compliance/          # Tax (e-Faktur), certificates, regulations
│   ├── logistics/           # Shipping, warehouses, inter-island routing
│   ├── support/             # Chat (Chatwoot), tickets, customer service
│   ├── content/             # Blog, careers, company information
│   ├── marketing/           # Campaigns, leads, landing pages
│   └── shared/              # Shared kernel
├── application/             # Use cases, commands, queries, DTOs
├── infrastructure/          # External integrations, repositories
│   ├── repositories/        # Repository implementations
│   ├── integrations/        # External service integrations
│   ├── cache/              # Caching infrastructure (v2.1)
│   ├── rate-limiting/      # Rate limiting (v2.1)
│   ├── search/             # Search infrastructure
│   ├── seo/                # SEO infrastructure
│   └── analytics/          # Analytics infrastructure
├── presentation/           # UI layer with enhanced structure (v2.2)
│   ├── components/         # React components
│   ├── layouts/           # Layout components (v2.2)
│   ├── pages/             # Page-level compositions (v2.2)
│   └── hooks/             # React hooks
└── types/                 # Shared TypeScript type definitions

migrations/                # Database migrations (v2.1)
benchmarks/               # Performance benchmarks (v2.1)
config/                   # Application configuration
```

Each domain contains standard DDD subdirectories:

- `entities/` - Core business entities with tests
- `value-objects/` - Immutable value objects with tests
- `repositories/` - Repository interfaces
- `services/` - Domain services with tests
- `events/` - Domain events
- `exceptions/` - Custom domain exceptions

### Configuration Structure

```txt
config/
├── constants/
│   ├── api.ts                # API endpoints
│   ├── company.ts            # Company-specific constants
│   └── indonesia.ts          # Indonesian-specific constants
├── environment/
│   ├── .env.example
│   ├── .env.development
│   ├── .env.test
│   ├── .env.staging
│   ├── .env.production
│   └── schema.ts             # Environment validation with Zod
├── features/                 # Feature flag configuration
│   ├── index.ts             # Feature flag aggregator
│   ├── commerce.ts          # Commerce features
│   ├── accounts.ts          # Account features
│   ├── content.ts           # Content features
│   ├── marketing.ts         # Marketing features
│   ├── support.ts           # Support features
│   ├── compliance.ts        # Compliance features
│   ├── logistics.ts         # Logistics features
│   ├── analytics.ts         # Analytics features
│   └── experimental.ts      # Experimental/beta features
├── app.config.ts            # Central application configuration
├── env.config.ts            # Environment configuration
└── index.ts                 # Central exports
```

## Environment Configuration

### Environment Variables

The project uses a comprehensive environment configuration system with:

1. **`.env.example`** - Template with all required environment variables
2. **`.env.local`** - Local development configuration (git-ignored)
3. **Zod validation** - Type-safe environment variable validation

### Key Configuration Categories

- **DigitalOcean Infrastructure**
  - Managed PostgreSQL Database
  - Managed Redis
  - Spaces (S3-compatible storage)
  - App Platform deployment settings

- **Indonesian Payment Gateways**
  - Midtrans for payment processing
  - Virtual Account support (BCA, Mandiri, BNI)
  - E-wallet integration (GoPay, OVO, DANA)

- **Indonesian Shipping Providers**
  - JNE, TIKI, Anteraja APIs
  - Inter-island routing support

- **Tax Compliance**
  - DJP e-Faktur integration
  - Indonesian VAT (PPN) handling

- **Authentication**
  - NextAuth.js configuration
  - Google OAuth
  - Email/password
  - Phone OTP support

## Technical Stack

- **Framework**: Next.js 15.1.0 with App Router
- **UI Library**: React 18.3.1 with shadcn/ui components
- **Styling**: TailwindCSS 3.x + CSS Modules
- **State Management**: Zustand 4.x (to be implemented)
- **Data Fetching**: Apollo Client 3.x for GraphQL (to be implemented)
- **Language**: TypeScript 5.x
- **Package Manager**: npm
- **Testing**: Jest + React Testing Library (configured)
- **Component Documentation**: Storybook 8.6.14 (configured)

## Development Setup

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git

### Installation Steps

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd smsp-storefront
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:visual` - Run visual regression tests
- `npm run test:visual:update` - Update visual regression baselines
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for deployment

### Database Migration Commands

- `npm run migration:create -- [migration-name]` - Create new migration
- `npm run migration:up` - Run pending migrations
- `npm run migration:down` - Rollback last migration
- `npm run migration:status` - Check migration status

### Performance Benchmark Commands

- `npm run benchmark` - Run all benchmarks
- `npm run benchmark -- [suite-name]` - Run specific benchmark
- `npm run benchmark:compare` - Compare with baseline
- `npm run benchmark:update-baseline` - Update baseline

### Deployment Commands

- `make deploy-staging` - Deploy to staging environment
- `make deploy-production` - Deploy to production environment

## Key Features Implemented

### 1. Domain-Driven Design Structure

- Complete domain contexts for all business areas
- Standard DDD patterns (entities, value objects, repositories, services)
- Clear separation between domain, application, infrastructure, and presentation layers

### 2. Environment Configuration

- 12-factor app compliant configuration
- Type-safe environment variables with Zod validation
- Separate client and server runtime configurations
- Indonesian-specific service integrations

### 3. TypeScript Configuration

- Strict type checking enabled
- Path aliases configured for clean imports
- Comprehensive type definitions structure

### 4. Testing Infrastructure (v2.2 Standards)

- **Jest**: Unit testing framework configured with jsdom environment
  - Test files use `.spec.ts` or `.spec.tsx` suffix (standardized convention)
  - Tests colocated with source files for true TDD workflow
- **React Testing Library**: Component testing with custom render utilities
- **Test Coverage**: 80% threshold enforced for all metrics
- **TDD Workflow**: Red-Green-Refactor cycle demonstrated
- **Performance Testing**: Benchmark tests with `.bench.ts` suffix
  - Baseline performance tracking
  - Automated performance regression detection
- **Storybook**: Component documentation and development environment
  - Version 8.6.14 with Next.js integration
  - Essential addons: controls, actions, links, a11y
  - Viewport presets for responsive testing (mobile, tablet, desktop)
  - Story-driven development workflow
  - All components must have `.stories.tsx` files
- **Playwright**: E2E and visual regression testing framework
  - Version 1.52.0 with multi-browser support (Chromium, Firefox, WebKit)
  - Visual regression testing configuration for consistent UI testing
  - Visual baselines stored in `.playwright/screenshots/`
  - Test utilities for accessibility, performance, and responsive testing
  - GitHub Actions integration for CI/CD pipeline
  - Separate configurations for E2E and visual regression tests

### 5. Security Considerations

- Environment variables properly separated
- Sensitive data excluded from version control
- Security headers configuration ready
- CORS and CSRF protection planned

## Feature Development

### Domain-Based Feature Management

The project uses a flexible, domain-based feature flag system that allows independent feature enablement across environments:

```typescript
// config/features/commerce.ts
export const COMMERCE_FEATURES: CommerceFeatures = {
  productCatalog: true,      // Basic product browsing
  advancedSearch: false,     // Elasticsearch integration
  shoppingCart: true,        // Shopping cart functionality
  checkout: false,           // Full checkout process
  paymentGateway: false,     // Payment processing
  bulkOrdering: false,       // Bulk order functionality
} as const;

// Type-safe feature check functions
import { isCommerceFeatureEnabled } from '@/config/features';

if (isCommerceFeatureEnabled('productCatalog')) {
  // Feature is enabled
}

// Enable features via environment variables
FEATURE_OVERRIDES='{"paymentGateway":true}' npm run dev
```

### Feature Domains

1. **Commerce Features** (`config/features/commerce.ts`)
   - Product catalog and browsing
   - Shopping cart functionality
   - Checkout and payment processing
   - Bulk ordering system
   - Advanced search capabilities

2. **Account Features** (`config/features/accounts.ts`)
   - User authentication
   - Individual vs company accounts
   - Account upgrade workflows
   - Multi-user management

3. **Content Features** (`config/features/content.ts`)
   - Blog and article management
   - Career postings
   - Company information pages
   - CMS integration

4. **Marketing Features** (`config/features/marketing.ts`)
   - Campaign management
   - A/B testing framework
   - Lead capture and scoring
   - Email marketing integration

5. **Support Features** (`config/features/support.ts`)
   - Live chat (Chatwoot)
   - Ticket system
   - FAQ management
   - Knowledge base

6. **Compliance Features** (`config/features/compliance.ts`)
   - Tax calculation (e-Faktur)
   - Certificate management
   - Regulatory compliance
   - Audit trails

7. **Logistics Features** (`config/features/logistics.ts`)
   - Shipping calculation
   - Multi-warehouse management
   - Inter-island routing
   - Delivery tracking

8. **Analytics Features** (`config/features/analytics.ts`)
   - Google Analytics integration
   - Custom event tracking
   - Conversion monitoring
   - Performance metrics

9. **Experimental Features** (`config/features/experimental.ts`)
   - Beta features
   - A/B testing experiments
   - Feature previews

### Feature Development Workflow

1. **Add Feature Flag**: Define in appropriate domain file
2. **Develop with TDD**: Write tests first, then implementation
3. **Deploy Disabled**: Ship with feature flag off
4. **Test in Staging**: Enable for testing environments
5. **Gradual Rollout**: Progressive production enablement
6. **Monitor & Iterate**: Track metrics and adjust

## Conventions

### File Naming

- **Files**: kebab-case with `.ts` or `.tsx` extension (e.g., `product-repository.ts`)
- **Test Files**: kebab-case with `.spec.ts` or `.spec.tsx` suffix (e.g., `product-repository.spec.ts`)
- **Performance Tests**: kebab-case with `.bench.ts` suffix (e.g., `product-search.bench.ts`)
- **Story Files**: kebab-case with `.stories.tsx` suffix (e.g., `button.stories.tsx`)
- **Directories**: kebab-case (e.g., `value-objects/`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase for interfaces and types (e.g., `IProductRepository`, `ProductType`)
- **Constants**: UPPER_SNAKE_CASE for exported constants
- **Feature Flags**: camelCase naming (e.g., `productCatalog`, `shoppingCart`)

### Git Workflow

- Main branch: `main`
- Development branch: `develop`
- Feature branches: `feature/feature-name`
- Git flow methodology

### Code Style

- Functional components with hooks
- TypeScript for all code
- No hardcoded values
- Mobile-first responsive design

### Visual Testing Standards

- All UI components must have Storybook stories
- Visual regression tests required for user-facing changes
- Test at three viewport sizes: mobile (375px), tablet (768px), desktop (1920px)
- Visual baselines stored in `.playwright/screenshots/`
- Review visual diffs before accepting PRs
- Update baselines only for intentional design changes

## Production Infrastructure (v2.1 Additions)

### Health Checks

- Comprehensive health monitoring at `/health` endpoints
- Readiness and liveness probes for Kubernetes
- Individual checks for database, Redis, external APIs, disk space

### Rate Limiting

- API protection with configurable strategies (token bucket, sliding window)
- Separate limits for authentication and general API endpoints
- Middleware integration for automatic enforcement

### Caching Infrastructure

- Multi-provider support (Redis, memory, CDN)
- Cache-aside and write-through strategies
- Automatic cache invalidation

### Database Migrations

- Version-controlled schema changes
- Up/down migration support
- Migration status tracking
- Automatic migration running in CI/CD

### Performance Benchmarking

- Baseline performance tracking
- API, rendering, and database query benchmarks
- Automated performance regression detection

## Indonesian Market Considerations

The platform is specifically designed for the Indonesian B2B steel market with:

- Multi-island logistics support
- Indonesian tax compliance (e-Faktur)
- Local payment methods (Virtual Accounts, E-wallets)
- Indonesian shipping providers
- Bahasa Indonesia language support (planned)
- NPWP/NIK validation for businesses
- Indonesian business regulations compliance

## 12-Factor App Compliance

This project follows all 12 factors:

1. **Codebase**: Single codebase in Git
2. **Dependencies**: Explicitly declared in package.json
3. **Config**: Environment-based with validation
4. **Backing Services**: Treated as attached resources
5. **Build, Release, Run**: Docker-based separation
6. **Processes**: Stateless application design
7. **Port Binding**: Self-contained Next.js server
8. **Concurrency**: Horizontal scaling ready
9. **Disposability**: Fast startup, graceful shutdown
10. **Dev/Prod Parity**: Docker ensures consistency
11. **Logs**: Structured logging to stdout
12. **Admin Processes**: Scripts in `scripts/` directory

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [12-Factor App](https://12factor.net/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [TDD Guide](./tdd-guide.md)
- [Testing Strategy](./testing-strategy.md)
- [Visual Testing Guide](./visual-testing.md)
- [Directory Structure v2.2](../architecture/directory-structure.md)
