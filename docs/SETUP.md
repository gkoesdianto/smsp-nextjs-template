# SMS Perkasa B2B E-commerce Platform - Setup Documentation

## Overview

This document describes the initial project setup for the SMS Perkasa B2B e-commerce platform, a Next.js 15 application following Domain-Driven Design (DDD) principles.

## Project Structure

### Domain-Driven Design Architecture

The project implements DDD with clear separation of concerns:

```txt
src/
├── domains/              # Domain layer - pure business logic
│   ├── account/         # User management, authentication, company accounts
│   ├── commerce/        # Products, orders, quotes, shopping cart
│   ├── approval/        # Workflows, budgets, multi-user approvals
│   ├── compliance/      # Tax (e-Faktur), certificates, regulations
│   ├── logistics/       # Shipping, warehouses, inter-island routing
│   ├── support/         # Chat (Chatwoot), tickets, customer service
│   ├── content/         # Blog, careers, company information
│   └── marketing/       # Campaigns, leads, landing pages
├── application/         # Use cases, commands, queries, DTOs
├── infrastructure/      # External integrations, repositories
├── presentation/        # UI components, pages, API routes
├── types/              # Shared TypeScript type definitions
└── config/             # Application configuration
```

Each domain contains standard DDD subdirectories:

- `entities/` - Core business entities
- `value-objects/` - Immutable value objects
- `repositories/` - Repository interfaces
- `services/` - Domain services

### Configuration Structure

```txt
src/config/
├── app.config.ts       # Central application configuration
├── constants.ts        # Indonesian B2B constants and enums
├── env.config.ts       # Zod-validated environment variables
└── index.ts           # Central exports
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
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:visual` - Run visual regression tests
- `npm run test:visual:update` - Update visual regression baselines
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for deployment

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

### 4. Testing Infrastructure

- **Jest**: Unit testing framework configured with jsdom environment
- **React Testing Library**: Component testing with custom render utilities
- **Test Coverage**: 80% threshold enforced for all metrics
- **TDD Workflow**: Red-Green-Refactor cycle demonstrated
- **Storybook**: Component documentation and development environment
  - Version 8.6.14 with Next.js integration
  - Essential addons: controls, actions, links, a11y
  - Viewport presets for responsive testing (mobile, tablet, desktop)
  - Story-driven development workflow
- **Playwright**: E2E and visual regression testing framework
  - Version 1.52.0 with multi-browser support (Chromium, Firefox, WebKit)
  - Visual regression testing configuration for consistent UI testing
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

```javascript
// config/features/commerce.js
export const COMMERCE_FEATURES = {
  FF_PRODUCT_CATALOG: true,      // Basic product browsing
  FF_ADVANCED_SEARCH: false,     // Elasticsearch integration
  FF_CART_PERSISTENCE: true,     // Shopping cart functionality
  FF_CHECKOUT_FLOW: false,       // Full checkout process
  FF_PAYMENT_GATEWAY: false,     // Payment processing
  FF_RFQ_SYSTEM: false,         // Request for quote
};

// Enable features via environment variables
FEATURE_OVERRIDES='{"FF_PAYMENT_GATEWAY":true}' npm run dev
```

### Feature Domains

1. **Commerce Features** (`config/features/commerce.js`)
   - Product catalog and browsing
   - Shopping cart functionality
   - Checkout and payment processing
   - Request for Quote (RFQ) system

2. **Account Features** (`config/features/accounts.js`)
   - User authentication
   - Individual vs company accounts
   - Account upgrade workflows
   - Multi-user management

3. **Content Features** (`config/features/content.js`)
   - Blog and article management
   - Career postings
   - Company information pages

4. **Marketing Features** (`config/features/marketing.js`)
   - Campaign management
   - A/B testing framework
   - Lead capture and scoring
   - Email marketing integration

5. **Support Features** (`config/features/support.js`)
   - Live chat (Chatwoot)
   - Ticket system
   - FAQ management

6. **Compliance Features** (`config/features/compliance.js`)
   - Tax calculation (e-Faktur)
   - Certificate management
   - Regulatory compliance

7. **Logistics Features** (`config/features/logistics.js`)
   - Shipping calculation
   - Multi-warehouse management
   - Inter-island routing

8. **Analytics Features** (`config/features/analytics.js`)
   - Google Analytics integration
   - Custom event tracking
   - Conversion monitoring

### Feature Development Workflow

1. **Add Feature Flag**: Define in appropriate domain file
2. **Develop with TDD**: Write tests first, then implementation
3. **Deploy Disabled**: Ship with feature flag off
4. **Test in Staging**: Enable for testing environments
5. **Gradual Rollout**: Progressive production enablement
6. **Monitor & Iterate**: Track metrics and adjust

## Conventions

### File Naming

- **Files**: kebab-case (e.g., `product-repository.ts`)
- **Directories**: kebab-case (e.g., `value-objects/`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase (e.g., `IProductRepository`, `ProductType`)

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

## Indonesian Market Considerations

The platform is specifically designed for the Indonesian B2B steel market with:

- Multi-island logistics support
- Indonesian tax compliance (e-Faktur)
- Local payment methods (Virtual Accounts, E-wallets)
- Indonesian shipping providers
- Bahasa Indonesia language support (planned)
- NPWP/NIK validation for businesses
- Indonesian business regulations compliance

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [12-Factor App](https://12factor.net/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
