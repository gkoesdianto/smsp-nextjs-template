# SMS Perkasa B2B Platform - Production-Ready Directory Structure v2.2

This document outlines the enhanced, TDD-focused, production-ready directory structure for the SMS Perkasa B2B steel products platform. This structure is optimized for Test-Driven Development, 12-factor app methodology, DigitalOcean deployment, and collaborative development.

## Key Enhancements from v2.1

1. **Enhanced Presentation Layer**: Added layouts and pages sections for better component organization
2. **Improved Storybook Structure**: Clear separation of layout and page-level component stories
3. **Domain-Aligned Page Organization**: Page components organized by DDD domains

## Previous Enhancements (v2.0 → v2.1)

1. **Enhanced Production Readiness**: Health checks, rate limiting, caching infrastructure
2. **Database Lifecycle Management**: Migration scripts and versioning
3. **Performance Optimization**: Benchmarks directory for performance baselines
4. **Improved 12-Factor Compliance**: Better service management and disposability
5. **Consistent Naming Conventions**: Standardized test file naming with `.spec.ts`

## Previous Enhancements (v1.0 → v2.0)

1. **TDD-First Structure**: Tests colocated with source files for true TDD workflow
2. **Visual Testing Integration**: Storybook and Playwright visual regression built-in
3. **Agile Feature Management**: Domain-based feature flags with environment overrides
4. **Indonesian Market Focus**: Dedicated utilities for local requirements
5. **Enhanced Developer Experience**: Better organization for team collaboration

## Naming Conventions

- **Files**: Use kebab-case for all TypeScript files (e.g., `product-repository.ts`)
- **Test Files**: Use `.spec.ts` suffix consistently, colocated with source (standardized from `.test.ts`)
- **Performance Tests**: Use `.bench.ts` suffix for benchmark files
- **Story Files**: Use `.stories.tsx` suffix for Storybook stories
- **Directories**: Use kebab-case for all directories (e.g., `value-objects/`)
- **Components**: Component directories use PascalCase only for the folder name (e.g., `ProductGrid/`)
- **Constants**: UPPER_SNAKE_CASE for exported constants
- **Feature Flags**: UPPER_SNAKE_CASE with `FF_` prefix (e.g., `FF_ENABLE_CHAT`)

## Complete Directory Structure

```bash
smsp-storefront/
├── .github/                        # GitHub Actions and templates
│   ├── workflows/
│   │   ├── ci.yml                 # Continuous Integration with TDD checks
│   │   ├── cd-staging.yml         # Deploy to staging
│   │   ├── cd-production.yml      # Deploy to production
│   │   ├── visual-regression.yml  # Visual regression tests
│   │   ├── security-scan.yml      # Security scanning
│   │   └── performance-test.yml   # Performance testing
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   └── test_failure.md
│   ├── pull_request_template.md
│   └── CODEOWNERS
│
├── .husky/                         # Git hooks for TDD enforcement
│   ├── pre-commit                 # Run tests before commit
│   ├── pre-push                   # Run full test suite before push
│   └── commit-msg                 # Enforce commit message format
│
├── .docker/                        # Docker configurations (12-factor: Dev/prod parity)
│   ├── development/
│   │   ├── Dockerfile
│   │   ├── docker-compose.yml
│   │   └── docker-compose.test.yml # Test environment
│   ├── staging/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   ├── production/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   └── nginx/
│       └── nginx.conf
│
├── .digitalocean/                  # DigitalOcean specific configs
│   ├── app.yaml                   # App Platform specification
│   ├── deploy.template.yaml       # Deployment template
│   └── .do/
│       └── app.yaml              # DO App Platform config
│
├── .storybook/                     # Storybook configuration
│   ├── main.ts
│   ├── preview.ts
│   ├── manager.ts
│   └── public/
│       └── mockServiceWorker.ts
│
├── .playwright/                    # Playwright test configuration
│   ├── screenshots/               # Visual regression baselines
│   │   ├── desktop/
│   │   ├── tablet/
│   │   └── mobile/
│   └── fixtures/
│       └── test-data.ts
│
├── config/                        # Configuration (12-factor: Config)
│   ├── constants/
│   │   ├── api.ts                # API endpoints
│   │   ├── features.ts           # Feature flags
│   │   ├── mvp-features.ts       # Phase 1 MVP features
│   │   ├── business.ts           # Business constants
│   │   └── indonesia.ts          # Indonesian-specific constants
│   ├── environment/
│   │   ├── .env.example
│   │   ├── .env.development
│   │   ├── .env.test             # Test environment vars
│   │   ├── .env.staging
│   │   ├── .env.production
│   │   └── schema.ts             # Environment validation with Zod
│   ├── features/                 # Feature flag configuration
│   │   ├── index.ts              # Feature flag aggregator
│   │   ├── commerce.ts           # Commerce features (catalog, cart, checkout)
│   │   ├── accounts.ts           # Account features (auth, profiles, upgrades)
│   │   ├── content.ts            # Content features (blog, careers, CMS)
│   │   ├── marketing.ts          # Marketing features (campaigns, A/B tests)
│   │   ├── support.ts            # Support features (chat, tickets, FAQ)
│   │   ├── compliance.ts         # Compliance features (tax, certificates)
│   │   ├── logistics.ts          # Logistics features (shipping, tracking)
│   │   ├── analytics.ts          # Analytics features (tracking, reports)
│   │   ├── experimental.ts       # Experimental/beta features
│   │   └── releases/             # Release-based groupings (optional)
│   │       ├── mvp.ts            # MVP feature set
│   │       ├── q1-2024.ts        # Q1 2024 releases
│   │       └── roadmap.ts        # Future feature planning
│   └── index.ts
│
├── public/                        # Static assets (CDN-ready)
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml               # Generated sitemap
│   ├── manifest.json             # PWA manifest
│   ├── service-worker.ts         # PWA service worker
│   ├── .well-known/              # Security files
│   │   └── security.txt
│   ├── icons/                    # App icons
│   │   ├── socmed/
│   │   └── categories/
│   ├── images/
│   │   ├── [organized by feature]
│   │   └── placeholders/
│   ├── documents/
│   │   ├── terms/
│   │   └── certificates/
│   └── locales/                  # i18n static translations
│       ├── id/
│       └── en/
│
├── migrations/                    # Database migrations (12-factor: Backing services)
│   ├── README.md                 # Migration guidelines
│   ├── scripts/
│   │   ├── migrate-up.ts        # Run pending migrations
│   │   ├── migrate-down.ts      # Rollback migrations
│   │   ├── create-migration.ts  # Generate new migration
│   │   └── migration-status.ts  # Check migration status
│   └── versions/                # Migration files by timestamp
│       ├── 20240107120000-initial-schema.ts
│       └── [timestamp-description].ts
│
├── benchmarks/                   # Performance benchmarks
│   ├── README.md                # Benchmark guidelines
│   ├── baselines/              # Performance baselines
│   │   └── baseline.json       # Current performance metrics
│   ├── suites/                 # Benchmark test suites
│   │   ├── api/
│   │   │   ├── product-search.bench.ts
│   │   │   └── checkout-flow.bench.ts
│   │   ├── rendering/
│   │   │   ├── product-list.bench.ts
│   │   │   └── homepage.bench.ts
│   │   └── database/
│   │       └── query-performance.bench.ts
│   └── run-benchmarks.ts       # Benchmark runner
│
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   └── [routes organized by User-Journey]
│   │
│   ├── __tests__/                # Integration tests
│   │   ├── domains/
│   │   ├── workflows/
│   │   ├── api/
│   │   └── helpers/
│   │       ├── test-utils.ts
│   │       └── test-factories.ts
│   │
│   ├── health/                   # Health check endpoints
│   │   ├── checks/              # Individual health checks
│   │   │   ├── database-check.ts
│   │   │   ├── database-check.spec.ts
│   │   │   ├── redis-check.ts
│   │   │   ├── redis-check.spec.ts
│   │   │   ├── external-api-check.ts
│   │   │   ├── external-api-check.spec.ts
│   │   │   └── disk-space-check.ts
│   │   ├── health-controller.ts
│   │   ├── health-controller.spec.ts
│   │   ├── readiness-probe.ts   # Kubernetes readiness
│   │   ├── liveness-probe.ts    # Kubernetes liveness
│   │   └── index.ts
│   │
│   ├── domains/                   # Domain layer (DDD core) with TDD
│   │   ├── account/              # Account Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── account-types/
│   │   │   │   │   ├── individual-account.ts
│   │   │   │   │   ├── individual-account.spec.ts
│   │   │   │   │   ├── company-account.ts
│   │   │   │   │   └── company-account.spec.ts
│   │   │   │   ├── account.ts
│   │   │   │   ├── account.spec.ts
│   │   │   │   ├── user.ts
│   │   │   │   ├── user.spec.ts
│   │   │   │   └── index.ts
│   │   │   ├── value-objects/
│   │   │   │   ├── account-id.ts
│   │   │   │   ├── account-id.spec.ts
│   │   │   │   ├── ktp-number.ts
│   │   │   │   ├── ktp-number.spec.ts
│   │   │   │   ├── npwp-number.ts
│   │   │   │   ├── npwp-number.spec.ts
│   │   │   │   └── [other VOs with tests]
│   │   │   ├── services/
│   │   │   │   ├── account-upgrade-service.ts
│   │   │   │   ├── account-upgrade-service.spec.ts
│   │   │   │   ├── upgrade-eligibility-service.ts
│   │   │   │   ├── upgrade-eligibility-service.spec.ts
│   │   │   │   └── [other services with tests]
│   │   │   ├── repositories/
│   │   │   │   └── [repository interfaces]
│   │   │   ├── events/
│   │   │   │   └── [domain events with tests]
│   │   │   ├── exceptions/
│   │   │   │   └── [custom exceptions]
│   │   │   └── index.ts
│   │   │
│   │   ├── [other domains following same pattern]
│   │   │
│   │   ├── marketing/            # Enhanced Marketing Context
│   │   │   ├── entities/
│   │   │   │   ├── campaign.ts
│   │   │   │   ├── campaign.spec.ts
│   │   │   │   ├── ab-test.ts
│   │   │   │   ├── ab-test.spec.ts
│   │   │   │   ├── email-campaign.ts
│   │   │   │   ├── email-campaign.spec.ts
│   │   │   │   └── [other entities with tests]
│   │   │   ├── services/
│   │   │   │   ├── ab-testing-service.ts
│   │   │   │   ├── ab-testing-service.spec.ts
│   │   │   │   ├── email-campaign-service.ts
│   │   │   │   ├── email-campaign-service.spec.ts
│   │   │   │   ├── lead-scoring-service.ts
│   │   │   │   ├── lead-scoring-service.spec.ts
│   │   │   │   └── [other services with tests]
│   │   │   └── [standard domain structure]
│   │   │
│   │   └── shared/               # Shared Kernel
│   │       ├── types/
│   │       ├── specifications/
│   │       └── utils/
│   │           ├── indonesia/     # Indonesian-specific utilities
│   │           │   ├── ktp-validator.ts
│   │           │   ├── ktp-validator.spec.ts
│   │           │   ├── npwp-validator.ts
│   │           │   ├── npwp-validator.spec.ts
│   │           │   ├── postal-code-mapper.ts
│   │           │   ├── postal-code-mapper.spec.ts
│   │           │   ├── island-router.ts
│   │           │   ├── island-router.spec.ts
│   │           │   ├── tax-calculator.ts
│   │           │   └── tax-calculator.spec.ts
│   │           └── [other utils]
│   │
│   ├── application/              # Application layer (Use Cases) with TDD
│   │   ├── [domain-organized use cases with tests]
│   │   └── interfaces/          # Port interfaces
│   │
│   ├── infrastructure/           # Infrastructure layer with TDD
│   │   ├── repositories/         # Repository implementations
│   │   │   └── [implementations with integration tests]
│   │   │
│   │   ├── integrations/        # External service integrations
│   │   │   ├── email/           # Email service integrations
│   │   │   │   ├── sendgrid-integration.ts
│   │   │   │   ├── sendgrid-integration.spec.ts
│   │   │   │   ├── mailchimp-integration.ts
│   │   │   │   └── mailchimp-integration.spec.ts
│   │   │   └── [other integrations with tests]
│   │   │
│   │   ├── search/              # Search infrastructure
│   │   │   ├── elasticsearch/
│   │   │   │   ├── client.ts
│   │   │   │   ├── client.spec.ts
│   │   │   │   ├── indexing/
│   │   │   │   │   ├── product-indexer.ts
│   │   │   │   │   └── product-indexer.spec.ts
│   │   │   │   └── queries/
│   │   │   │       ├── product-search.ts
│   │   │   │       └── product-search.spec.ts
│   │   │   └── algolia/        # Alternative search provider
│   │   │
│   │   ├── seo/                # SEO infrastructure
│   │   │   ├── sitemap-generator.ts
│   │   │   ├── sitemap-generator.spec.ts
│   │   │   ├── schema-generator.ts
│   │   │   ├── schema-generator.spec.ts
│   │   │   ├── meta-manager.ts
│   │   │   └── meta-manager.spec.ts
│   │   │
│   │   ├── analytics/          # Analytics infrastructure
│   │   │   ├── google-analytics/
│   │   │   │   ├── ga4-client.ts
│   │   │   │   └── ga4-client.spec.ts
│   │   │   ├── mixpanel/
│   │   │   ├── custom-events/
│   │   │   └── conversion-tracking/
│   │   │
│   │   ├── pwa/               # PWA infrastructure
│   │   │   ├── offline-handler.ts
│   │   │   ├── offline-handler.spec.ts
│   │   │   ├── cache-strategy.ts
│   │   │   └── cache-strategy.spec.ts
│   │   │
│   │   ├── cache/             # Caching infrastructure
│   │   │   ├── providers/
│   │   │   │   ├── redis/
│   │   │   │   │   ├── redis-cache.ts
│   │   │   │   │   ├── redis-cache.spec.ts
│   │   │   │   │   └── redis-config.ts
│   │   │   │   ├── memory/
│   │   │   │   │   ├── memory-cache.ts
│   │   │   │   │   └── memory-cache.spec.ts
│   │   │   │   └── cdn/
│   │   │   │       ├── cdn-cache.ts
│   │   │   │       └── cdn-cache.spec.ts
│   │   │   ├── strategies/
│   │   │   │   ├── cache-aside.ts
│   │   │   │   ├── cache-aside.spec.ts
│   │   │   │   ├── write-through.ts
│   │   │   │   └── write-through.spec.ts
│   │   │   ├── cache-manager.ts
│   │   │   ├── cache-manager.spec.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── rate-limiting/     # Rate limiting infrastructure
│   │   │   ├── strategies/
│   │   │   │   ├── token-bucket.ts
│   │   │   │   ├── token-bucket.spec.ts
│   │   │   │   ├── sliding-window.ts
│   │   │   │   └── sliding-window.spec.ts
│   │   │   ├── middleware/
│   │   │   │   ├── api-rate-limiter.ts
│   │   │   │   ├── api-rate-limiter.spec.ts
│   │   │   │   ├── auth-rate-limiter.ts
│   │   │   │   └── auth-rate-limiter.spec.ts
│   │   │   ├── rate-limit-manager.ts
│   │   │   ├── rate-limit-manager.spec.ts
│   │   │   └── index.ts
│   │   │
│   │   └── [other infrastructure with tests]
│   │
│   ├── presentation/            # Presentation layer (UI) with TDD
│   │   ├── components/          # React Components with tests & stories
│   │   │   ├── features/        # Feature components by domain
│   │   │   │   ├── account/
│   │   │   │   │   ├── auth/
│   │   │   │   │   │   ├── LoginForm/
│   │   │   │   │   │   │   ├── LoginForm.tsx
│   │   │   │   │   │   │   ├── LoginForm.spec.tsx
│   │   │   │   │   │   │   ├── LoginForm.stories.tsx
│   │   │   │   │   │   │   └── index.ts
│   │   │   │   │   │   └── [other components with tests & stories]
│   │   │   │   └── [other domains following same pattern]
│   │   │   │
│   │   │   ├── shared/          # Shared Components with tests & stories
│   │   │   │   └── [shared components with tests & stories]
│   │   │   │
│   │   │   └── ui/              # Base UI Components (shadcn) with stories
│   │   │       └── [UI components with stories]
│   │   │
│   │   ├── layouts/            # Layout Components with tests & stories
│   │   │   ├── MainLayout/
│   │   │   │   ├── MainLayout.tsx
│   │   │   │   ├── MainLayout.spec.tsx
│   │   │   │   ├── MainLayout.stories.tsx
│   │   │   │   └── index.ts
│   │   │   ├── AuthLayout/
│   │   │   │   ├── AuthLayout.tsx
│   │   │   │   ├── AuthLayout.spec.tsx
│   │   │   │   ├── AuthLayout.stories.tsx
│   │   │   │   └── index.ts
│   │   │   ├── AdminLayout/
│   │   │   │   ├── AdminLayout.tsx
│   │   │   │   ├── AdminLayout.spec.tsx
│   │   │   │   ├── AdminLayout.stories.tsx
│   │   │   │   └── index.ts
│   │   │   └── CheckoutLayout/
│   │   │       ├── CheckoutLayout.tsx
│   │   │       ├── CheckoutLayout.spec.tsx
│   │   │       ├── CheckoutLayout.stories.tsx
│   │   │       └── index.ts
│   │   │
│   │   ├── pages/              # Page-level Component Compositions with stories
│   │   │   ├── commerce/
│   │   │   │   ├── ProductListingPage/
│   │   │   │   │   ├── ProductListingPage.tsx
│   │   │   │   │   ├── ProductListingPage.spec.tsx
│   │   │   │   │   ├── ProductListingPage.stories.tsx
│   │   │   │   │   └── index.ts
│   │   │   │   ├── ProductDetailPage/
│   │   │   │   │   ├── ProductDetailPage.tsx
│   │   │   │   │   ├── ProductDetailPage.spec.tsx
│   │   │   │   │   ├── ProductDetailPage.stories.tsx
│   │   │   │   │   └── index.ts
│   │   │   │   └── CartPage/
│   │   │   │       ├── CartPage.tsx
│   │   │   │       ├── CartPage.spec.tsx
│   │   │   │       ├── CartPage.stories.tsx
│   │   │   │       └── index.ts
│   │   │   ├── account/
│   │   │   │   ├── LoginPage/
│   │   │   │   │   ├── LoginPage.tsx
│   │   │   │   │   ├── LoginPage.spec.tsx
│   │   │   │   │   ├── LoginPage.stories.tsx
│   │   │   │   │   └── index.ts
│   │   │   │   └── ProfilePage/
│   │   │   │       ├── ProfilePage.tsx
│   │   │   │       ├── ProfilePage.spec.tsx
│   │   │   │       ├── ProfilePage.stories.tsx
│   │   │   │       └── index.ts
│   │   │   └── [other domains following same pattern]
│   │   │
│   │   ├── hooks/              # React Hooks with tests
│   │   │   ├── account/
│   │   │   │   ├── use-auth.ts
│   │   │   │   ├── use-auth.spec.ts
│   │   │   │   └── [other hooks with tests]
│   │   │   └── [other domains]
│   │   │
│   │   └── [other presentation layer items]
│   │
│   └── middleware.ts            # Next.js middleware root
│
├── e2e/                        # E2E tests (Playwright)
│   ├── fixtures/
│   │   ├── test-data.ts
│   │   └── page-objects/
│   ├── specs/
│   │   ├── critical/           # Critical user paths (must always pass)
│   │   ├── commerce/           # Commerce domain tests
│   │   ├── accounts/           # Account domain tests
│   │   ├── content/            # Content domain tests
│   │   ├── support/            # Support domain tests
│   │   └── smoke/              # Quick smoke tests for deployments
│   ├── visual/                 # Visual regression tests
│   │   ├── homepage.spec.ts
│   │   ├── product-pages.spec.ts
│   │   └── [other visual tests]
│   └── helpers/
│       └── test-helpers.ts
│
├── scripts/                    # Utility scripts (12-factor: Admin processes)
│   ├── test/
│   │   ├── run-unit-tests.ts
│   │   ├── run-visual-tests.ts
│   │   └── generate-coverage.ts
│   ├── build/
│   ├── deploy/
│   │   ├── digitalocean-deploy.sh
│   │   └── [deployment scripts]
│   └── [other scripts]
│
├── docs/                       # Documentation
│   ├── development/
│   │   ├── tdd-guide.md       # TDD workflow guide
│   │   ├── testing-strategy.md
│   │   ├── visual-testing.md
│   │   └── setup.md
│   ├── architecture/
│   │   ├── phase-planning.md
│   │   └── [architecture docs]
│   └── deployment/
│       ├── digitalocean-guide.md
│       └── [deployment docs]
│
├── monitoring/                 # Monitoring configs (12-factor: Logs)
│   ├── digitalocean/          # DO-specific monitoring
│   │   ├── alerts.yaml
│   │   └── dashboards.yaml
│   └── [other monitoring configs]
│
├── .vscode/                    # VSCode settings for team
│   ├── settings.json          # Shared settings
│   ├── launch.json            # Debug configurations
│   ├── extensions.json        # Recommended extensions
│   └── snippets/              # Code snippets
│       ├── test-snippets.json
│       └── component-snippets.json
│
├── package.json               # Dependencies with test scripts
├── package-lock.json
├── jest.config.js             # Jest testing configuration
├── jest.setup.js              # Jest setup with testing-library
├── playwright.config.ts       # E2E testing configuration
├── eslint.config.mjs          # ESLint with testing rules
├── .prettierrc               # Prettier configuration
├── .gitignore
├── .env.example              # Environment template
├── Dockerfile                # Production Dockerfile
├── docker-compose.yml        # Local development
├── docker-compose.test.yml   # Test environment
├── Makefile                  # Common commands
├── CLAUDE.md                 # AI assistance guide
└── README.md                 # Project documentation
```

## Key Improvements for Production Readiness

### 1. Test-Driven Development (TDD) Structure

- **Colocated Tests**: Every source file has its test file in the same directory
- **Test Coverage**: Enforced via git hooks and CI/CD pipeline
- **Visual Testing**: Storybook stories for all components
- **Test Organization**: Clear separation of unit, integration, and E2E tests
- **Performance Testing**: Benchmark suites with baseline tracking
- **Consistent Naming**: Standardized `.spec.ts` suffix for all test files

### 2. Feature Flag System

```typescript
// config/features/commerce.ts
export const COMMERCE_FEATURES = {
  FF_PRODUCT_CATALOG: true,
  FF_ADVANCED_SEARCH: false,
  FF_CART_PERSISTENCE: true,
  FF_CHECKOUT_FLOW: false,
  FF_PAYMENT_GATEWAY: false,
  FF_RFQ_SYSTEM: false,
} as const;

// config/features/index.ts
import { COMMERCE_FEATURES } from './commerce';
import { ACCOUNT_FEATURES } from './accounts';
import { EXPERIMENTAL_FEATURES } from './experimental';

export const FEATURES = {
  ...COMMERCE_FEATURES,
  ...ACCOUNT_FEATURES,
  ...EXPERIMENTAL_FEATURES,
  // Override with environment-specific flags
  ...(process.env.FEATURE_OVERRIDES ? JSON.parse(process.env.FEATURE_OVERRIDES) : {})
} as const;
```

### 3. DigitalOcean Optimization

- **`.digitalocean/` directory**: DO-specific configurations
- **App Platform ready**: Proper app.yaml configuration
- **Monitoring integration**: DO monitoring dashboards
- **CDN optimization**: Static assets organized for Spaces CDN

### 4. Enhanced Developer Experience

- **VSCode Configuration**: Shared settings and snippets
- **Git Hooks**: Automated test running and linting
- **Docker Compose**: Multiple environments (dev, test)
- **Makefile**: Common commands for consistency

### 5. Indonesian Market Support

- **Dedicated utilities**: KTP/NPWP validators, tax calculators
- **Island routing**: Inter-island logistics helpers
- **Localization**: Proper i18n structure

### 6. Agile Feature Management

```typescript
// Domain-based feature toggling
import { FEATURES } from '@/config/features';

if (FEATURES.FF_PRODUCT_CATALOG) {
  // Render product catalog
}

// Environment-based overrides
// Set FEATURE_OVERRIDES='{"FF_PAYMENT_GATEWAY":true}' in staging

// Release grouping (optional)
import { MVP_FEATURES } from '@/config/features/releases/mvp';
// Use for milestone tracking without rigid phase coupling
```

### Benefits of Domain-Based Feature Flags

1. **Flexibility**: Features can be enabled/disabled independently of release phases
2. **A/B Testing**: Easy to enable features for specific user segments
3. **Rollback Safety**: Quick feature disabling without code deployment
4. **Cross-Domain Features**: Features spanning multiple domains are easier to manage
5. **Environment Control**: Override any feature flag via environment variables
6. **Gradual Rollout**: Enable features progressively across environments

Example scenarios:

- Enable payment gateway in staging while keeping it disabled in production
- Test new search algorithm with 10% of users
- Quickly disable a problematic feature without reverting code
- Enable B2B features for specific pilot customers

### 7. Enhanced 12-Factor App Compliance

The directory structure now fully supports all 12 factors:

#### I. Codebase

- Single codebase tracked in Git
- Multiple deployments via environment configs

#### II. Dependencies

- Explicitly declared in `package.json`
- No system-wide packages assumed

#### III. Config

- Environment-based configuration with schema validation
- `.env.*` files for different environments
- Zod schema for config validation

#### IV. Backing Services

- **Database migrations**: Version-controlled schema changes
- **Cache infrastructure**: Pluggable cache providers
- **Health checks**: Monitor backing service connections
- Service connections treated as attached resources

#### V. Build, Release, Run

- Docker configurations for consistent builds
- Separate build/release stages in CI/CD
- Deployment scripts in `scripts/deploy/`

#### VI. Processes

- Stateless application design
- Session data in external stores (Redis)
- No file system dependencies for state

#### VII. Port Binding

- Next.js self-contained web server
- Configurable port via environment

#### VIII. Concurrency

- Horizontal scaling ready
- Process types defined in Docker configs
- Rate limiting for resource protection

#### IX. Disposability

- **Graceful shutdown handlers** in health checks
- Fast startup with optimized builds
- Proper cleanup in middleware

#### X. Dev/Prod Parity

- Docker ensures environment consistency
- Same backing services across environments
- Minimal time/personnel/tool gaps

#### XI. Logs

- Structured logging to stdout
- Monitoring configurations for aggregation
- No local log file management

#### XII. Admin

- Migration scripts in `migrations/`
- Admin scripts in `scripts/`
- One-off tasks run in identical environments

## Development Workflow

### 1. TDD Workflow

```bash
# 1. Write failing test
npm run test:watch -- account.spec.ts

# 2. Write minimal code to pass
# 3. Refactor with confidence
# 4. Run full suite before commit
npm run test

# 5. Run performance benchmarks for critical paths
npm run benchmark
```

### 2. Visual Testing Workflow

```bash
# 1. Write component
# 2. Create Storybook story
npm run storybook

# 3. Run visual tests
npm run test:visual

# 4. Update baselines if needed
npm run test:visual:update
```

### 3. Feature Development

```bash
# 1. Add feature flag to appropriate domain file
# 2. Develop with TDD (test first!)
# 3. Deploy with flag disabled
# 4. Enable in development/staging for testing
# 5. Gradual production rollout
# 6. Monitor and iterate

# Quick enable/disable via environment
FEATURE_OVERRIDES='{"FF_NEW_FEATURE":true}' npm run dev
```

### 4. Database Migration Workflow

```bash
# Create a new migration
npm run migration:create -- add-user-preferences

# Run pending migrations
npm run migration:up

# Rollback last migration
npm run migration:down

# Check migration status
npm run migration:status
```

### 5. Performance Monitoring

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

## Deployment (DigitalOcean)

### App Platform Deployment

```bash
# Deploy to staging
make deploy-staging

# Deploy to production
make deploy-production
```

### Environment Management

- Development: Local Docker
- Test: Docker Compose with test DB
- Staging: DO App Platform (staging)
- Production: DO App Platform (production)

## Team Collaboration

### 1. Consistent Structure

- Same patterns across all domains
- Predictable file locations
- Clear naming conventions

### 2. Automated Quality

- Pre-commit hooks run tests
- CI/CD enforces standards
- Visual regression prevents UI breaks

### 3. Documentation

- TDD guide for onboarding
- Architecture decisions recorded
- Phase planning visible

## Migration from v1.0

1. **Move tests to colocated structure**
2. **Add Storybook stories to components**
3. **Implement feature flags**
4. **Add visual test baselines**
5. **Update CI/CD pipelines**

This structure ensures:

- **True TDD workflow** with colocated tests and consistent naming
- **Production readiness** for DigitalOcean with enhanced infrastructure
- **Scalable architecture** for all 6 phases with performance monitoring
- **Excellent developer experience** for team collaboration
- **Indonesian market focus** with dedicated utilities
- **Full 12-factor app compliance** with all principles implemented
- **Enhanced reliability** with health checks, rate limiting, and caching
- **Database lifecycle management** with migration versioning
- **Performance optimization** with benchmark tracking

## Summary of v2.2 Enhancements

### Presentation Layer Additions

1. **Layouts** (`src/presentation/layouts/`): Dedicated section for layout components
   - MainLayout: Primary application layout
   - AuthLayout: Authentication flow layouts
   - AdminLayout: Administrative interface layouts
   - CheckoutLayout: E-commerce checkout flow layouts

2. **Pages** (`src/presentation/pages/`): Page-level component compositions
   - Organized by DDD domains (commerce, account, etc.)
   - Each page has tests and Storybook stories
   - Clear separation from feature components

### Improved Component Organization

- **Components**: Atomic and feature-specific components
- **Layouts**: Structural components for page layouts
- **Pages**: Full page compositions combining components and layouts

### Benefits

- Better separation of concerns in the presentation layer
- Clearer Storybook organization with Layout and Page categories
- Improved reusability of layout components
- Easier testing of page-level integrations

## Summary of v2.1 Enhancements

### Infrastructure Additions

1. **Health Checks** (`src/health/`): Comprehensive health monitoring with readiness/liveness probes
2. **Rate Limiting** (`src/infrastructure/rate-limiting/`): API protection with configurable strategies
3. **Caching** (`src/infrastructure/cache/`): Multi-provider caching with various strategies
4. **Migrations** (`migrations/`): Database version control with up/down capabilities
5. **Benchmarks** (`benchmarks/`): Performance baseline tracking and comparison

### Improved Conventions

- Standardized test file naming (`.spec.ts`)
- Performance test files (`.bench.ts`)
- Consistent directory structure across all domains

### Enhanced 12-Factor Compliance

- Better backing service management
- Explicit disposability patterns
- Improved build/release/run separation
- Enhanced admin process handling

These enhancements make the platform more robust, scalable, and ready for production deployment while maintaining excellent developer experience.
