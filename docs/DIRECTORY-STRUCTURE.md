# SMS Perkasa B2B Platform - Production-Ready Directory Structure v2.0

This document outlines the enhanced, TDD-focused, production-ready directory structure for the SMS Perkasa B2B steel products platform. This structure is optimized for Test-Driven Development, 12-factor app methodology, DigitalOcean deployment, and collaborative development.

## Key Enhancements from v1.0

1. **TDD-First Structure**: Tests colocated with source files for true TDD workflow
2. **Visual Testing Integration**: Storybook and Playwright visual regression built-in
3. **Agile Feature Management**: Domain-based feature flags with environment overrides
4. **Indonesian Market Focus**: Dedicated utilities for local requirements
5. **Enhanced Developer Experience**: Better organization for team collaboration

## Naming Conventions

- **Files**: Use kebab-case for all JavaScript files (e.g., `product-repository.js`)
- **Test Files**: Use `.test.js` or `.spec.js` suffix, colocated with source
- **Story Files**: Use `.stories.js` suffix for Storybook stories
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
│   ├── main.js
│   ├── preview.js
│   ├── manager.js
│   └── public/
│       └── mockServiceWorker.js
│
├── .playwright/                    # Playwright test configuration
│   ├── screenshots/               # Visual regression baselines
│   │   ├── desktop/
│   │   ├── tablet/
│   │   └── mobile/
│   └── fixtures/
│       └── test-data.js
│
├── config/                        # Configuration (12-factor: Config)
│   ├── constants/
│   │   ├── api.js                # API endpoints
│   │   ├── features.js           # Feature flags
│   │   ├── mvp-features.js       # Phase 1 MVP features
│   │   ├── business.js           # Business constants
│   │   └── indonesia.js          # Indonesian-specific constants
│   ├── environment/
│   │   ├── .env.example
│   │   ├── .env.development
│   │   ├── .env.test             # Test environment vars
│   │   ├── .env.staging
│   │   ├── .env.production
│   │   └── schema.js             # Environment validation with Zod
│   ├── features/                 # Feature flag configuration
│   │   ├── index.js              # Feature flag aggregator
│   │   ├── commerce.js           # Commerce features (catalog, cart, checkout)
│   │   ├── accounts.js           # Account features (auth, profiles, upgrades)
│   │   ├── content.js            # Content features (blog, careers, CMS)
│   │   ├── marketing.js          # Marketing features (campaigns, A/B tests)
│   │   ├── support.js            # Support features (chat, tickets, FAQ)
│   │   ├── compliance.js         # Compliance features (tax, certificates)
│   │   ├── logistics.js          # Logistics features (shipping, tracking)
│   │   ├── analytics.js          # Analytics features (tracking, reports)
│   │   ├── experimental.js       # Experimental/beta features
│   │   └── releases/             # Release-based groupings (optional)
│   │       ├── mvp.js            # MVP feature set
│   │       ├── q1-2024.js        # Q1 2024 releases
│   │       └── roadmap.js        # Future feature planning
│   └── index.js
│
├── public/                        # Static assets (CDN-ready)
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml               # Generated sitemap
│   ├── manifest.json             # PWA manifest
│   ├── service-worker.js         # PWA service worker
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
├── src/
│   ├── __tests__/                # Integration tests
│   │   ├── domains/
│   │   ├── workflows/
│   │   ├── api/
│   │   └── helpers/
│   │       ├── test-utils.js
│   │       └── test-factories.js
│   │
│   ├── domains/                   # Domain layer (DDD core) with TDD
│   │   ├── account/              # Account Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── account-types/
│   │   │   │   │   ├── individual-account.js
│   │   │   │   │   ├── individual-account.test.js
│   │   │   │   │   ├── company-account.js
│   │   │   │   │   └── company-account.test.js
│   │   │   │   ├── account.js
│   │   │   │   ├── account.test.js
│   │   │   │   ├── user.js
│   │   │   │   ├── user.test.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── account-id.js
│   │   │   │   ├── account-id.test.js
│   │   │   │   ├── ktp-number.js
│   │   │   │   ├── ktp-number.test.js
│   │   │   │   ├── npwp-number.js
│   │   │   │   ├── npwp-number.test.js
│   │   │   │   └── [other VOs with tests]
│   │   │   ├── services/
│   │   │   │   ├── account-upgrade-service.js
│   │   │   │   ├── account-upgrade-service.test.js
│   │   │   │   ├── upgrade-eligibility-service.js
│   │   │   │   ├── upgrade-eligibility-service.test.js
│   │   │   │   └── [other services with tests]
│   │   │   ├── repositories/
│   │   │   │   └── [repository interfaces]
│   │   │   ├── events/
│   │   │   │   └── [domain events with tests]
│   │   │   ├── exceptions/
│   │   │   │   └── [custom exceptions]
│   │   │   └── index.js
│   │   │
│   │   ├── [other domains following same pattern]
│   │   │
│   │   ├── marketing/            # Enhanced Marketing Context
│   │   │   ├── entities/
│   │   │   │   ├── campaign.js
│   │   │   │   ├── campaign.test.js
│   │   │   │   ├── ab-test.js
│   │   │   │   ├── ab-test.test.js
│   │   │   │   ├── email-campaign.js
│   │   │   │   ├── email-campaign.test.js
│   │   │   │   └── [other entities with tests]
│   │   │   ├── services/
│   │   │   │   ├── ab-testing-service.js
│   │   │   │   ├── ab-testing-service.test.js
│   │   │   │   ├── email-campaign-service.js
│   │   │   │   ├── email-campaign-service.test.js
│   │   │   │   ├── lead-scoring-service.js
│   │   │   │   ├── lead-scoring-service.test.js
│   │   │   │   └── [other services with tests]
│   │   │   └── [standard domain structure]
│   │   │
│   │   └── shared/               # Shared Kernel
│   │       ├── types/
│   │       ├── specifications/
│   │       └── utils/
│   │           ├── indonesia/     # Indonesian-specific utilities
│   │           │   ├── ktp-validator.js
│   │           │   ├── ktp-validator.test.js
│   │           │   ├── npwp-validator.js
│   │           │   ├── npwp-validator.test.js
│   │           │   ├── postal-code-mapper.js
│   │           │   ├── postal-code-mapper.test.js
│   │           │   ├── island-router.js
│   │           │   ├── island-router.test.js
│   │           │   ├── tax-calculator.js
│   │           │   └── tax-calculator.test.js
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
│   │   │   │   ├── sendgrid-integration.js
│   │   │   │   ├── sendgrid-integration.test.js
│   │   │   │   ├── mailchimp-integration.js
│   │   │   │   └── mailchimp-integration.test.js
│   │   │   └── [other integrations with tests]
│   │   │
│   │   ├── search/              # Search infrastructure
│   │   │   ├── elasticsearch/
│   │   │   │   ├── client.js
│   │   │   │   ├── client.test.js
│   │   │   │   ├── indexing/
│   │   │   │   │   ├── product-indexer.js
│   │   │   │   │   └── product-indexer.test.js
│   │   │   │   └── queries/
│   │   │   │       ├── product-search.js
│   │   │   │       └── product-search.test.js
│   │   │   └── algolia/        # Alternative search provider
│   │   │
│   │   ├── seo/                # SEO infrastructure
│   │   │   ├── sitemap-generator.js
│   │   │   ├── sitemap-generator.test.js
│   │   │   ├── schema-generator.js
│   │   │   ├── schema-generator.test.js
│   │   │   ├── meta-manager.js
│   │   │   └── meta-manager.test.js
│   │   │
│   │   ├── analytics/          # Analytics infrastructure
│   │   │   ├── google-analytics/
│   │   │   │   ├── ga4-client.js
│   │   │   │   └── ga4-client.test.js
│   │   │   ├── mixpanel/
│   │   │   ├── custom-events/
│   │   │   └── conversion-tracking/
│   │   │
│   │   ├── pwa/               # PWA infrastructure
│   │   │   ├── offline-handler.js
│   │   │   ├── offline-handler.test.js
│   │   │   ├── cache-strategy.js
│   │   │   └── cache-strategy.test.js
│   │   │
│   │   └── [other infrastructure with tests]
│   │
│   ├── presentation/            # Presentation layer (UI) with TDD
│   │   ├── app/                # Next.js App Router
│   │   │   └── [routes organized by domain]
│   │   │
│   │   ├── components/          # React Components with tests & stories
│   │   │   ├── features/        # Feature components by domain
│   │   │   │   ├── account/
│   │   │   │   │   ├── auth/
│   │   │   │   │   │   ├── LoginForm/
│   │   │   │   │   │   │   ├── LoginForm.js
│   │   │   │   │   │   │   ├── LoginForm.test.js
│   │   │   │   │   │   │   ├── LoginForm.stories.js
│   │   │   │   │   │   │   └── index.js
│   │   │   │   │   │   └── [other components with tests & stories]
│   │   │   │   └── [other domains following same pattern]
│   │   │   │
│   │   │   ├── shared/          # Shared Components with tests & stories
│   │   │   │   └── [shared components with tests & stories]
│   │   │   │
│   │   │   └── ui/              # Base UI Components (shadcn) with stories
│   │   │       └── [UI components with stories]
│   │   │
│   │   ├── hooks/              # React Hooks with tests
│   │   │   ├── account/
│   │   │   │   ├── use-auth.js
│   │   │   │   ├── use-auth.test.js
│   │   │   │   └── [other hooks with tests]
│   │   │   └── [other domains]
│   │   │
│   │   └── [other presentation layer items]
│   │
│   └── middleware.js            # Next.js middleware root
│
├── e2e/                        # E2E tests (Playwright)
│   ├── fixtures/
│   │   ├── test-data.js
│   │   └── page-objects/
│   ├── specs/
│   │   ├── critical/           # Critical user paths (must always pass)
│   │   ├── commerce/           # Commerce domain tests
│   │   ├── accounts/           # Account domain tests
│   │   ├── content/            # Content domain tests
│   │   ├── support/            # Support domain tests
│   │   └── smoke/              # Quick smoke tests for deployments
│   ├── visual/                 # Visual regression tests
│   │   ├── homepage.spec.js
│   │   ├── product-pages.spec.js
│   │   └── [other visual tests]
│   └── helpers/
│       └── test-helpers.js
│
├── scripts/                    # Utility scripts (12-factor: Admin processes)
│   ├── test/
│   │   ├── run-unit-tests.js
│   │   ├── run-visual-tests.js
│   │   └── generate-coverage.js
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
├── playwright.config.js       # E2E testing configuration
├── .eslintrc.js              # ESLint with testing rules
├── .prettierrc               # Prettier configuration
├── .gitignore
├── .env.example              # Environment template
├── Dockerfile                # Production Dockerfile
├── docker-compose.yml        # Local development
├── docker-compose.test.yml   # Test environment
├── Makefile                  # Common commands
├── CLAUDE.md                 # AI assistance guide
├── README.md                 # Project documentation
└── TESTING.md               # Testing guidelines
```

## Key Improvements for Production Readiness

### 1. Test-Driven Development (TDD) Structure

- **Colocated Tests**: Every source file has its test file in the same directory
- **Test Coverage**: Enforced via git hooks and CI/CD pipeline
- **Visual Testing**: Storybook stories for all components
- **Test Organization**: Clear separation of unit, integration, and E2E tests

### 2. Feature Flag System

```javascript
// config/features/commerce.js
export const COMMERCE_FEATURES = {
  FF_PRODUCT_CATALOG: true,
  FF_ADVANCED_SEARCH: false,
  FF_CART_PERSISTENCE: true,
  FF_CHECKOUT_FLOW: false,
  FF_PAYMENT_GATEWAY: false,
  FF_RFQ_SYSTEM: false,
};

// config/features/index.js
import { COMMERCE_FEATURES } from './commerce';
import { ACCOUNT_FEATURES } from './accounts';
import { EXPERIMENTAL_FEATURES } from './experimental';

export const FEATURES = {
  ...COMMERCE_FEATURES,
  ...ACCOUNT_FEATURES,
  ...EXPERIMENTAL_FEATURES,
  // Override with environment-specific flags
  ...(process.env.FEATURE_OVERRIDES ? JSON.parse(process.env.FEATURE_OVERRIDES) : {})
};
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

```javascript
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

## Development Workflow

### 1. TDD Workflow

```bash
# 1. Write failing test
npm run test:watch -- account.test.js

# 2. Write minimal code to pass
# 3. Refactor with confidence
# 4. Run full suite before commit
npm run test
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

- **True TDD workflow** with colocated tests
- **Production readiness** for DigitalOcean
- **Scalable architecture** for all 6 phases
- **Excellent developer experience** for team collaboration
- **Indonesian market focus** with dedicated utilities
