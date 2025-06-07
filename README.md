# SMS Perkasa B2B E-commerce Platform v2.2

A production-ready B2B e-commerce platform for steel and building materials in Indonesia, built with Next.js 15, TypeScript, and following Domain-Driven Design principles with Test-Driven Development practices.

## Overview

SMS Perkasa addresses critical pain points in the Indonesian steel market:

- Complex multi-island logistics
- Lack of price transparency
- Inefficient procurement processes
- Regulatory compliance challenges

## Tech Stack

- **Framework**: Next.js 15.1.0 with App Router
- **UI**: React 18 + shadcn/ui + TailwindCSS
- **Architecture**: Domain-Driven Design (DDD) + Clean Architecture
- **Infrastructure**: DigitalOcean (Southeast Asia)
- **Language**: TypeScript 5.x (no JavaScript allowed)
- **Testing**: Jest + React Testing Library + Playwright (TDD)
- **Visual Testing**: Playwright visual regression + Storybook 8.x
- **Production Features**: Health checks, rate limiting, caching, migrations
- **Performance**: Benchmarking with baseline tracking

## Project Structure

```txt
src/
├── domains/          # Domain layer - pure business logic
│   ├── account/     # Account management domain
│   ├── commerce/    # Product, catalog, pricing
│   ├── logistics/   # Shipping and inventory
│   └── shared/      # Shared kernel
├── application/      # Use cases, commands, queries, DTOs
├── infrastructure/   # External integrations, repositories
│   ├── cache/       # Caching infrastructure (Redis, CDN)
│   ├── rate-limiting/ # API rate limiting
│   ├── search/      # Elasticsearch integration
│   └── repositories/ # Data access layer
├── presentation/     # UI components, pages, API routes
│   ├── components/  # React components
│   │   ├── features/ # Feature-specific components
│   │   ├── shared/  # Shared components
│   │   └── ui/      # Base UI components (shadcn)
│   ├── layouts/     # Layout components (v2.2)
│   └── pages/       # Page-level compositions (v2.2)
├── health/          # Health check endpoints
├── types/           # Shared TypeScript type definitions
└── config/          # Application configuration
    ├── constants/   # Business constants
    ├── environment/ # Environment configs with Zod
    └── features/    # Feature flags by domain
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git

### Installation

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

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:visual` - Run visual regression tests
- `npm run test:visual:update` - Update visual regression baselines
- `npm run storybook` - Start Storybook dev server
- `npm run build-storybook` - Build Storybook for deployment
- `npm run migration:create -- [name]` - Create new database migration
- `npm run migration:up` - Run pending migrations
- `npm run migration:down` - Rollback last migration
- `npm run migration:status` - Check migration status
- `npm run benchmark` - Run all performance benchmarks
- `npm run benchmark -- [suite]` - Run specific benchmark suite
- `npm run benchmark:compare` - Compare with baseline
- `npm run benchmark:update-baseline` - Update baseline after improvements

## Documentation

### Development

- [Setup Guide](docs/development/setup.md) - Detailed setup instructions
- [Testing Strategy](docs/development/testing-strategy.md) - Testing guidelines
- [TDD Guide](docs/development/tdd-guide.md) - Test-Driven Development guide
- [Visual Testing](docs/development/visual-testing.md) - Visual regression testing

### Architecture

- [Directory Structure](docs/architecture/directory-structure.md) - Project organization
- [Phase Planning](docs/architecture/phase-planning.md) - Development roadmap
- [Refactoring Analysis](docs/architecture/refactoring-analysis.md) - Structure migration

### Deployment

- [DigitalOcean Guide](docs/deployment/digitalocean-guide.md) - Deployment instructions

### Project

- [CLAUDE.md](CLAUDE.md) - AI assistant guidelines
- [CHANGELOG.md](CHANGELOG.md) - Version history

## Features

The platform uses a domain-based feature flag system for agile development and gradual rollouts:

### Commerce Domain

- [ ] Product catalog with real-time inventory
- [ ] Advanced search with Elasticsearch
- [ ] Shopping cart with persistence
- [ ] Checkout and order management
- [ ] Request for Quote (RFQ) system
- [ ] Bulk pricing and tiered discounts

### Account Management

- [ ] User authentication (Email/Google/Phone)
- [ ] Individual vs Company accounts
- [ ] Account upgrade workflows
- [ ] Multi-user company management
- [ ] Role-based permissions (RBAC)
- [ ] Credit limit management

### Content & Marketing

- [ ] Blog/CMS system
- [ ] Career postings
- [ ] Marketing campaign management
- [ ] A/B testing framework
- [ ] Lead capture and scoring
- [ ] Email marketing integration

### Customer Support

- [ ] Live chat (Chatwoot integration)
- [ ] WhatsApp Business API
- [ ] Support ticket system
- [ ] FAQ management
- [ ] Agent assignment and routing

### Compliance & Logistics

- [ ] Indonesian tax calculation (PPN)
- [ ] E-Faktur integration
- [ ] Certificate management (SNI)
- [ ] Multi-warehouse inventory
- [ ] Inter-island shipping optimization
- [ ] Carrier integration (JNE, TIKI, Anteraja)

### Analytics & Monitoring

- [ ] Google Analytics 4 integration
- [ ] Custom event tracking
- [ ] Conversion monitoring
- [ ] Performance metrics
- [ ] User behavior analytics

### Feature Management

Enable features independently via environment variables:

```bash
# Enable payment gateway in staging
FEATURE_OVERRIDES='{"paymentGateway":true}' npm run dev
```

Features are organized by domain in `config/features/`:

- `commerce.ts` - Product, cart, checkout features
- `accounts.ts` - Authentication and user management
- `content.ts` - CMS and blog features
- `marketing.ts` - Campaign and lead management
- `support.ts` - Chat and ticket features
- `compliance.ts` - Tax and regulatory features
- `logistics.ts` - Shipping and inventory features
- `analytics.ts` - Tracking and reporting features

## v2.2 Production Infrastructure

### Health Monitoring

- Comprehensive health checks at `/health` endpoints
- Readiness and liveness probes for Kubernetes
- Individual service health checks (database, Redis, external APIs)
- Latency tracking and automated alerts

### Rate Limiting

- Token bucket and sliding window algorithms
- Configurable per-endpoint limits
- Protection against API abuse
- Separate limits for auth and general endpoints

### Caching Infrastructure

- Multi-provider support (Redis, Memory, CDN)
- Cache-aside and write-through strategies
- Automatic cache invalidation
- TTL management per resource type

### Database Migrations

- Version-controlled schema changes
- Up/down migration support
- Migration status tracking
- Automatic rollback on failure

### Performance Benchmarking

- Baseline performance tracking
- API endpoint benchmarks
- Database query performance tests
- Automated regression detection

### Visual Testing

- Playwright visual regression testing
- Storybook component documentation
- Multiple viewport testing
- Baseline management workflow

## Indonesian Market Features

- **Payment Methods**: Virtual Accounts (BCA, Mandiri, BNI), E-wallets (GoPay, OVO, DANA)
- **Shipping**: JNE, TIKI, Anteraja with inter-island routing
- **Tax Compliance**: DJP e-Faktur integration
- **Business Validation**: NPWP/NIK verification
- **Language**: Bahasa Indonesia & English

## Development Guidelines

- **Architecture**: Follow DDD principles
- **Testing**: TDD with minimum 80% coverage
- **Visual Testing**: All UI changes require visual regression tests
- **Component Documentation**: All components must have Storybook stories
- **Code Style**: Functional components, TypeScript strict mode
- **Git Flow**: feature → develop → main
- **Mobile First**: Responsive design priority
- **PR Requirements**:
  - All tests passing (unit, E2E, visual)
  - Visual diffs reviewed and approved
  - Storybook stories for new components

## Contributing

Please read [CLAUDE.md](CLAUDE.md) for development guidelines and conventions.

## License

Private - SMS Perkasa © 2024

## Contact

For more information about this project, please contact the SMS Perkasa development team.
