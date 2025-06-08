# Development Setup Guide - SMS Perkasa B2B Platform v2.2

Comprehensive setup and configuration guide for the SMS Perkasa B2B e-commerce platform development environment.

**Last Updated**: January 2025  
**Version**: 2.2.0  
**Audience**: Development Team

## 📑 Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Development](#development)
6. [Testing](#testing)
7. [Production](#production)
8. [Troubleshooting](#troubleshooting)
9. [Best Practices](#best-practices)
10. [Resources](#resources)
11. [Changelog](#-changelog)

## Overview

This guide covers the complete setup process for the SMS Perkasa B2B e-commerce platform v2.2, a production-ready Next.js 15 application following Domain-Driven Design (DDD) principles with Test-Driven Development (TDD) practices.

### Key Features in v2.2

- Enhanced presentation layer with layouts and pages
- Standardized `.spec.ts` testing convention
- Production infrastructure with health checks and monitoring
- Visual regression testing with Playwright
- Performance benchmarking framework

## Prerequisites

### System Requirements

- **Node.js**: >= 18.x (LTS recommended)
- **npm**: >= 9.x
- **Git**: >= 2.x
- **PostgreSQL**: >= 14.x (for local development)
- **Redis**: >= 7.x (optional, for caching)
- **Docker**: >= 24.x (optional, for containerized development)

### Recommended Tools

- **VS Code**: Latest version with recommended extensions
- **Chrome/Edge**: For debugging and testing
- **Postman/Insomnia**: For API testing
- **TablePlus/pgAdmin**: For database management

## Installation

### 1. Clone Repository

```bash
git clone [repository-url]
cd smsp-storefront
```

### 2. Install Dependencies

```bash
# Install all dependencies
npm install

# Install husky git hooks
npm run prepare
```

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your configuration
code .env.local
```

### 4. Database Setup

```bash
# Create database
createdb smsp_development

# Run migrations
npm run migration:up

# Seed development data (optional)
npm run db:seed
```

## Configuration

### Environment Variables

The project uses Zod for type-safe environment validation. Key configuration categories:

#### Application Config

```env
# Basic Settings
NODE_ENV=development
APP_URL=http://localhost:3000
PORT=3000

# Security
SESSION_SECRET=your-secret-key
ENCRYPTION_KEY=your-encryption-key
```

#### Database Configuration

```env
# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/smsp_development
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10
```

#### External Services

```env
# Redis (optional)
REDIS_URL=redis://localhost:6379

# Email Service
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password

# Storage (DigitalOcean Spaces)
DO_SPACES_KEY=your-spaces-key
DO_SPACES_SECRET=your-spaces-secret
DO_SPACES_ENDPOINT=sgp1.digitaloceanspaces.com
DO_SPACES_BUCKET=smsp-assets
DO_SPACES_REGION=sgp1
```

#### Indonesian Market Integration

```env
# Payment Gateways
MIDTRANS_SERVER_KEY=your-key
MIDTRANS_CLIENT_KEY=your-key
XENDIT_API_KEY=your-key

# Shipping Providers
JNE_API_KEY=your-key
TIKI_API_KEY=your-key

# Tax Integration
DJP_API_KEY=your-key
DJP_ENDPOINT=https://api.pajak.go.id
```

### Feature Flags

Configure feature toggles in `config/features/`:

```typescript
// config/features/commerce.ts
export const COMMERCE_FEATURES = {
  productCatalog: true,    // Phase 1
  shoppingCart: false,     // Phase 2
  bulkOrdering: false,     // Phase 4
};
```

## Development

### Available Scripts

#### Development & Build

```bash
npm run dev          # Start development server (port 3000)
npm run build        # Build for production
npm start           # Run production build
npm run analyze     # Analyze bundle size
```

#### Code Quality

```bash
npm run lint        # Run ESLint
npm run lint:fix    # Fix ESLint issues
npm run typecheck   # TypeScript type checking
npm run format      # Format with Prettier
```

#### Testing Commands

```bash
npm test                  # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
npm run test:e2e         # E2E tests
npm run test:visual      # Visual regression
npm run test:unit        # Unit tests only
```

#### Storybook

```bash
npm run storybook        # Start Storybook (port 6006)
npm run build-storybook  # Build static Storybook
```

#### Database & Migrations

```bash
npm run migration:create -- name    # Create migration
npm run migration:up               # Run migrations
npm run migration:down             # Rollback
npm run migration:status           # Check status
```

#### Performance

```bash
npm run benchmark              # Run all benchmarks
npm run benchmark:api         # API benchmarks
npm run benchmark:render      # Rendering benchmarks
```

### Project Structure

The project follows Domain-Driven Design with clear separation:

```txt
src/
├── app/              # Next.js App Router
├── domains/          # Business logic
├── application/      # Use cases
├── infrastructure/   # External services
└── presentation/     # UI components
```

For detailed structure, see [Project Structure Documentation](../architecture/project-structure.md).

### Development Workflow

1. **Create Feature Branch**

   ```bash
   git checkout -b feature/your-feature
   ```

2. **Write Tests First (TDD)**

   ```bash
   npm run test:watch
   ```

3. **Implement Feature**

   - Follow DDD principles
   - Use TypeScript strictly
   - Maintain test coverage

4. **Run Quality Checks**

   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```

5. **Create Pull Request**

   - Include tests
   - Update documentation
   - Pass CI checks

## Testing

### Test Structure

```txt
src/
├── __tests__/           # Integration tests
├── domains/
│   └── commerce/
│       └── entities/
│           ├── product.ts
│           └── product.spec.ts  # Unit test
└── e2e/                 # E2E tests
    ├── specs/
    └── visual/         # Visual regression
```

### Running Tests

```bash
# Unit tests
npm test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Visual regression
npm run test:visual
npm run test:visual:update  # Update baselines

# Coverage
npm run test:coverage
```

### Testing Best Practices

1. Follow AAA pattern (Arrange, Act, Assert)
2. Write descriptive test names
3. Mock external dependencies
4. Maintain > 80% coverage
5. Use factories for test data

## Production

### Build Process

```bash
# Production build
npm run build

# Analyze bundle
npm run analyze

# Run production locally
npm start
```

### Health Checks

The application includes comprehensive health monitoring:

- `/health` - Overall system health
- `/health/ready` - Readiness probe
- `/health/live` - Liveness probe

### Performance Features

- **Caching**: Redis integration with multiple strategies
- **Rate Limiting**: API protection with configurable limits
- **CDN**: Static asset optimization
- **Database**: Connection pooling and query optimization

### Deployment

For deployment instructions, see [DigitalOcean Deployment Guide](../deployment/digitalocean-guide.md).

## Troubleshooting

### Common Issues

#### Installation Problems

**Issue**: npm install fails

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Database Connection

**Issue**: Cannot connect to PostgreSQL

```bash
# Check PostgreSQL status
pg_ctl status

# Verify connection string
psql $DATABASE_URL
```

#### TypeScript Errors

**Issue**: Type errors after pulling changes

```bash
# Regenerate types
npm run typecheck -- --force

# Clear TypeScript cache
rm -rf node_modules/.cache/typescript
```

#### Test Failures

**Issue**: Tests fail on fresh clone

```bash
# Ensure test database exists
createdb smsp_test

# Run migrations on test DB
NODE_ENV=test npm run migration:up
```

### Getting Help

1. Check existing issues on GitHub
2. Review documentation thoroughly
3. Ask in team Slack channel
4. Create detailed bug report

## Best Practices

### Development Guidelines

1. **Always Use TypeScript**
   - No `any` types
   - Strict mode enabled
   - Define interfaces for all data

2. **Follow TDD Workflow**
   - Write test first
   - Implement minimum code
   - Refactor with confidence

3. **Domain-Driven Design**
   - Keep domains isolated
   - Use value objects
   - Implement repositories

4. **Code Quality**
   - Run linter before commit
   - Maintain test coverage
   - Document complex logic

### Security Considerations

- Never commit secrets
- Use environment variables
- Validate all inputs
- Implement rate limiting
- Regular dependency updates

### Performance Guidelines

- Optimize images before commit
- Use React.memo wisely
- Implement lazy loading
- Monitor bundle size
- Cache expensive operations

## Resources

### Internal Documentation

- [Testing Guide](./testing-guide.md) - Comprehensive testing practices
- [Visual Testing](./visual-testing.md) - Storybook and regression testing
- [Project Structure](../architecture/project-structure.md) - Architecture details
- [Phase Planning](../architecture/phase-planning.md) - Development roadmap

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Docs](https://playwright.dev/docs/intro)

### Technical Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| Framework | Next.js | 15.1.0 | React framework |
| Language | TypeScript | 5.x | Type safety |
| Styling | Tailwind CSS | 3.x | Utility CSS |
| State | Zustand | 4.x | State management |
| Testing | Jest | 29.x | Unit testing |
| E2E | Playwright | 1.x | E2E testing |
| Database | PostgreSQL | 14.x | Data persistence |
| Cache | Redis | 7.x | Performance |

## 📝 Changelog

### v2.2.0 (January 2025)

- Added visual regression testing with Playwright
- Implemented Storybook for component documentation
- Enhanced production infrastructure with health checks
- Added performance benchmarking framework
- Standardized test file naming to `.spec.ts`

### v2.1.0 (December 2024)

- Introduced database migration system
- Added rate limiting middleware
- Implemented caching infrastructure
- Enhanced environment validation with Zod

### v2.0.0 (November 2024)

- Complete refactor to Domain-Driven Design
- Migrated to Next.js 15 App Router
- Implemented Test-Driven Development practices
- Added comprehensive TypeScript support

### v1.0.0 (October 2024)

- Initial release with basic e-commerce features
- Multi-language support
- Indonesian payment gateway integration
