# Changelog

All notable changes to the SMS Perkasa B2B E-commerce Platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Documentation sync checking script (`npm run docs:check-sync`) to verify consistency across documentation files

### Fixed

- Corrected documentation to accurately show `.env.*` files in root directory instead of `config/environment/`
  - Updated `docs/architecture/project-structure.md` to reflect correct file locations
  - Added all environment file types to root directory structure
  - Clarified that only `schema.ts` remains in `config/environment/`
- Initial Next.js 15.1.0 project setup with App Router
- Domain-Driven Design (DDD) architecture implementation
  - Created 8 domain contexts: account, commerce, approval, compliance, logistics, support, content, marketing
  - Standard DDD structure with entities, value-objects, repositories, and services
- Comprehensive environment configuration system
  - DigitalOcean infrastructure configuration (Database, Redis, Spaces, App Platform)
  - Indonesian payment gateway integration setup (Midtrans)
  - Indonesian shipping provider configurations (JNE, TIKI, Anteraja)
  - Indonesian tax compliance setup (DJP e-Faktur)
  - Authentication configuration (NextAuth.js)
- TypeScript configuration with strict type checking
- Application configuration structure
  - `app.config.ts` - Central configuration management
  - `constants.ts` - Indonesian B2B specific constants
  - `env.config.ts` - Zod-validated environment variables
- Project documentation
  - Setup documentation (docs/development/setup.md)
  - Testing guide (docs/development/testing-guide.md) - Comprehensive testing documentation combining TDD and strategies
  - Visual testing guide (docs/development/visual-testing.md)
  - Phase planning documentation (docs/architecture/phase-planning.md)
  - DigitalOcean deployment guide (docs/deployment/digitalocean-guide.md)
  - Updated CLAUDE.md with project guidelines
- Development tooling
  - ESLint configuration
  - Tailwind CSS 4.1.8 setup
  - Git flow branching strategy
- Comprehensive testing infrastructure
  - Jest and React Testing Library configuration
  - Test coverage requirements (80% threshold)
  - Custom test utilities and render helpers
  - Sample Button component with TDD implementation
  - Storybook 8.6.14 for component documentation
    - Next.js integration
    - Essential addons (controls, actions, links, a11y)
    - Viewport presets for responsive testing
    - Story-driven development setup
  - Playwright 1.52.0 for E2E and visual regression testing
    - Multi-browser support (Chromium, Firefox, WebKit)
    - Separate configurations for E2E and visual tests
    - Test utilities for accessibility and performance testing
    - GitHub Actions workflow for automated testing
    - Sample E2E tests demonstrating TDD approach
    - Visual regression test examples with baseline management
    - Indonesian test data fixtures

### Changed

- Renamed `directory-structure.md` to `project-structure.md` for better clarity
- Consolidated project structure documentation to avoid duplication:
  - `project-structure.md` is now the single source of truth for project structure
  - Other documentation files reference it for complete structure details
  - Only relevant structure examples are kept in each doc
- Streamlined README.md to avoid content duplication:
  - Replaced duplicated sections with references to detailed documentation
  - Removed detailed installation steps (reference setup.md)
  - Removed full script list (reference setup.md and testing-guide.md)
  - Removed feature details (reference phase-planning.md and setup.md)
  - Removed infrastructure details (reference project-structure.md)
  - Removed development guideline details (reference testing-guide.md and CLAUDE.md)
- Fixed CSS import issue in globals.css (removed unused tw-animate-css)
- Updated .gitignore to include .env.local and storybook-static
- Downgraded React from v19 to v18.3.1 for ecosystem compatibility

### Technical Details

- **Framework**: Next.js 15.1.0 with Turbopack
- **UI**: React 18.3.1 with TailwindCSS
- **Language**: TypeScript 5.x
- **Architecture**: Domain-Driven Design (DDD)
- **Infrastructure**: DigitalOcean (Southeast Asia region)
- **Testing**: Jest + React Testing Library
- **Documentation**: Storybook 8.6.14

### Security

- Environment variables properly separated between client and server
- Sensitive configuration excluded from version control
- Type-safe configuration with runtime validation

### Infrastructure Updates

- Enhanced project directory structure to v2.0
  - TDD-first approach with colocated test files
  - Domain-based feature flag system (replacing phase-based approach)
  - Storybook and Playwright visual regression integration
  - DigitalOcean deployment optimizations
  - Enhanced developer experience with VSCode configs and Git hooks
  - Indonesian market-specific utilities
  - PWA support structure

### Feature Management

- Implemented domain-based feature flags for flexible development:
  - `commerce.js` - Product catalog, cart, checkout features
  - `accounts.js` - Authentication and user management features
  - `content.js` - Blog and CMS features
  - `marketing.js` - Campaign and lead management features
  - `support.js` - Chat and ticket system features
  - `compliance.js` - Tax and regulatory features
  - `logistics.js` - Shipping and inventory features
  - `analytics.js` - Tracking and reporting features
  - `experimental.js` - Beta features for testing
- Environment variable overrides for quick feature toggling
- Optional release groupings without rigid phase coupling

## [0.1.0] - Initial Release (Planned)

### MVP Features (Domain-Based)

**Commerce Domain**:

- Static product catalog with categories
- Basic product search and filtering
- Product detail pages with specifications

**Content Domain**:

- Company information pages
- Static content management
- SEO optimization

**Marketing Domain**:

- Homepage with marketing sections
- Lead capture forms
- Basic analytics tracking

This release focuses on establishing the foundation with key commerce and content features, with other domains prepared for gradual feature enablement.
