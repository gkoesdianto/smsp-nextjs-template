# Changelog

All notable changes to the SMS Perkasa B2B E-commerce Platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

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
  - Setup documentation (docs/SETUP.md)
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

## [0.1.0] - Initial Release (Planned)

- Phase 1 MVP: Static product catalog and company information site
