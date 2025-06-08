# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Commands

### Development

```bash
npm run dev              # Start dev server with Turbopack (port 3000)
npm run build            # Build for production
npm start                # Run production build
```

### Testing (TDD Workflow)

```bash
npm test                 # Run all tests
npm run test:watch       # Watch mode for TDD
npm run test:coverage    # Check coverage (target: >80%)
npm run test:e2e         # Playwright E2E tests
npm run test:visual      # Visual regression tests
npm run test:visual:update  # Update visual baselines
```

### Code Quality

```bash
npm run lint             # ESLint check
npm run typecheck        # TypeScript type checking
npm run storybook        # Component documentation (port 6006)
npm run docs:check-sync  # Verify documentation consistency
```

### Database & Migrations

```bash
npm run migration:create -- name    # Create new migration
npm run migration:up               # Run pending migrations
npm run migration:down             # Rollback last migration
npm run migration:status           # Check migration status
```

### Performance

```bash
npm run benchmark              # Run all benchmarks
npm run benchmark -- api/product-search  # Run specific benchmark
npm run benchmark:compare      # Compare with baseline
```

## High-Level Architecture

This project follows **Domain-Driven Design (DDD)** with **Test-Driven Development (TDD)** practices:

```txt
src/
├── app/              # Next.js 15 App Router pages
├── domains/          # Business logic (entities, value objects, services)
├── application/      # Use cases and orchestration
├── infrastructure/   # External services (DB, APIs, cache, etc.)
└── presentation/     # UI components, layouts, and pages
```

### Key Architectural Principles

1. **Domain Isolation**: Each domain (commerce, account, logistics, etc.) is self-contained with no direct dependencies on other domains
2. **Test-First Development**: Every file has a colocated `.spec.ts` test file - write tests before implementation
3. **Feature Flags**: Domain-based feature toggles in `config/features/` for gradual rollouts
4. **Indonesian Market Focus**: Dedicated utilities for KTP/NPWP validation, tax calculations, and multi-island logistics

### Critical Patterns

#### Infrastructure Configuration

```typescript
// Always use the configuration service for infrastructure components
import { configurationService } from '@infrastructure/config';

const dbConfig = configurationService.getDatabaseConfig();
const emailConfig = configurationService.getEmailConfig();
```

#### Feature Flags

```typescript
import { isCommerceFeatureEnabled } from '@/config/features';

if (isCommerceFeatureEnabled('shoppingCart')) {
  // Feature is enabled
}
```

#### Testing Conventions

- Test files: `*.spec.ts` or `*.spec.tsx` (colocated with source)
- Performance tests: `*.bench.ts`
- Visual tests: In `e2e/visual/`
- Story files: `*.stories.tsx`

### Production Infrastructure

The app includes comprehensive production features:

- **Health Checks**: `/health`, `/health/ready`, `/health/live` endpoints
- **Rate Limiting**: Token bucket and sliding window strategies
- **Caching**: Multi-provider support (Redis, memory, CDN)
- **Monitoring**: Sentry integration, structured logging
- **Database Migrations**: Version-controlled schema changes

### Environment Configuration

The project uses Zod for type-safe environment validation:

- Schema defined in `config/environment/schema.ts`
- Separate schemas for MVP vs Production environments
- Environment files in project root (`.env.local`, `.env.test`, etc.)

### Development Workflow

1. **Always read tests first** to understand existing behavior
2. **Write failing tests** before implementing features
3. **Run `npm run lint` and `npm run typecheck`** before committing
4. **Update documentation** when changing architecture
5. **Use absolute imports** from `@/` prefix

### Critical Notes

- **TypeScript Only**: No JavaScript files except for configuration
- **No `any` types**: Use proper typing or `unknown`
- **Coverage Requirements**: 80% overall, 90% for domain layer
- **Component Organization**: Components → Layouts → Pages hierarchy
- **Migration Safety**: Always test migrations on a copy first

### Important-instruction-reminders

- Do what has been asked; nothing more, nothing less.
- NEVER create files unless they're absolutely necessary for achieving your goal.
- ALWAYS prefer editing an existing file to creating a new one.
- NEVER proactively create documentation files (*.md) or README files.
