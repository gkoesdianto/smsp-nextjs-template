# Claude Code Project Context

This document provides Claude Code with project-specific context and navigation to detailed documentation.

## Core Principle: Documentation-First Approach

**Before starting ANY task**, Claude Code MUST:

1. Read the relevant documentation from the appropriate guide below
2. Understand existing patterns and conventions from the codebase
3. Plan implementation according to documented guidelines

**After completing ANY task**, Claude Code MUST:

1. Update any affected documentation
2. Run `npm run docs:check-sync` to verify consistency
3. Create new documentation if implementing new patterns

## Documentation Navigation Guide

### Essential Documentation Map

- **Project Overview**: [README.md](./README.md) - Start here for project goals and quick start
- **Project Structure**: [docs/architecture/project-structure.md](./docs/architecture/project-structure.md) - Complete DDD architecture and folder organization
- **Development Setup**: [docs/development/setup.md](./docs/development/setup.md) - Technical stack, environment setup, all commands
- **Testing Practices**: [docs/development/testing-guide.md](./docs/development/testing-guide.md) - TDD workflow, testing strategies, examples
- **Visual Testing**: [docs/development/visual-testing.md](./docs/development/visual-testing.md) - Storybook and Playwright visual regression
- **Deployment**: [docs/deployment/digitalocean-guide.md](./docs/deployment/digitalocean-guide.md) - Production deployment procedures
- **Documentation Sync**: [docs/development/documentation-sync.md](./docs/development/documentation-sync.md) - Maintaining documentation consistency

### When to Read Which Documentation

| Task Type | Primary Documentation | Secondary Documentation |
|-----------|----------------------|------------------------|
| Adding new features | Project Structure → Testing Guide | Setup Guide (for commands) |
| Writing tests | Testing Guide | Visual Testing (for UI) |
| Creating components | Project Structure → Visual Testing | Testing Guide |
| Modifying architecture | Project Structure | Documentation Sync |
| Setting up environment | Setup Guide | README |
| Deploying changes | Deployment Guide | Setup Guide |
| Updating any code | Relevant guide → Documentation Sync | - |

## Project Quick Reference

### Tech Stack Overview

- **Framework**: Next.js 15.1.0 with App Router
- **UI**: React 18 with shadcn/ui components
- **Styling**: TailwindCSS 3.x + CSS Modules
- **State**: Zustand 4.x
- **Data**: Apollo Client 3.x for GraphQL
- **Language**: TypeScript 5.x (NO JavaScript files allowed except for configuration files)
- **Testing**: Jest + React Testing Library, Playwright
- **Architecture**: Domain-Driven Design (DDD)
- **Development**: Test-Driven Development (TDD)

### Essential Commands

```bash
# Most frequently used commands
npm run dev              # Start development server
npm test                # Run tests
npm run test:watch      # Run tests in watch mode
npm run lint            # Check code quality
npm run typecheck       # Check TypeScript types
npm run test:e2e        # Run E2E tests
npm run storybook       # Start Storybook

# For complete command list, see docs/development/setup.md
```

### Critical File Naming Conventions

- **Files**: kebab-case with `.ts` or `.tsx` (e.g., `product-repository.ts`)
- **Test Files**: MUST use `.spec.ts` or `.spec.tsx` suffix (e.g., `product-repository.spec.ts`)
- **Story Files**: Use `.stories.tsx` suffix (e.g., `button.stories.tsx`)
- **Configuration Files**: May use `.js`, `.ts`, `.mjs`, or `.cjs` extensions for compatibility (e.g., `jest.config.js`, `playwright.config.ts`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase (e.g., `IProductRepository`, `ProductType`)

For complete naming conventions, see [Project Structure - Naming Conventions](./docs/architecture/project-structure.md#naming-conventions).

## Claude-Specific Instructions

### Code Style Requirements

1. **ALWAYS write tests first** - No production code without a failing test
2. **TypeScript only** - Never create .js files (except config files)
3. **Follow DDD principles** - Keep domains isolated
4. **Use absolute imports** - From `@/` prefix
5. **Pass all checks** - Run `npm run lint` and `npm run typecheck`

**Note**: Configuration files (jest.config.js, *.config.mjs, etc.) may use JavaScript for tooling compatibility.

### Documentation Update Protocol

When changing project structure:

1. Update `docs/architecture/project-structure.md` FIRST
2. Update other affected documentation
3. Run `npm run docs:check-sync`
4. Update CHANGELOG.md
5. Commit documentation changes with code changes

### Markdown Documentation Standards

When writing or editing markdown documentation:

1. **Link Fragments**: Include emoji characters in anchor links (e.g., `[🎯 Overview](#-overview)` not `[🎯 Overview](#overview)`)
2. **Blank Lines**: Always add blank lines:
   - After headings before lists
   - Around lists (before and after)
3. **Trailing Spaces**: Remove trailing spaces (except for intentional line breaks with 2 spaces)
4. **File Ending**: Ensure files end with a single newline character
5. **Run Linting**: Check markdown with your editor's linter before committing

### Important Behavioral Notes

- **Never write production code without a failing test first**
- **Never create documentation unless explicitly requested**
- **Always check existing patterns before implementing new ones**
- **Use the Task tool for complex searches to reduce context usage**
- **Run lint and typecheck after making changes**

### Quick Architecture Reference

The project follows Domain-Driven Design with these layers:

- **Domain Layer** (`src/domains/`) - Business logic, entities, value objects
- **Application Layer** (`src/application/`) - Use cases, orchestration
- **Infrastructure Layer** (`src/infrastructure/`) - External services, repositories
- **Presentation Layer** (`src/presentation/`) - UI components, pages

For detailed architecture, see [Project Structure](./docs/architecture/project-structure.md).

### Infrastructure Configuration Usage

When working with infrastructure components, use the configuration service:

```typescript
import { configurationService } from '@infrastructure/config';
```

See [Project Structure - Infrastructure Configuration](./docs/architecture/project-structure.md#infrastructure-configuration-management) for details.

### Testing Quick Reference

Follow TDD cycle: Red → Green → Refactor

- Write test first (it should fail)
- Write minimal code to pass
- Refactor while keeping tests green

For complete testing guidelines, see [Testing Guide](./docs/development/testing-guide.md).

### Feature Flag Usage

```typescript
import { isCommerceFeatureEnabled } from '@/config/features';

if (isCommerceFeatureEnabled('productCatalog')) {
  // Feature is enabled
}
```

For feature flag details, see [Setup Guide - Feature Development](./docs/development/setup.md#feature-development).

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

## Final Reminders

1. **Read documentation before acting** - This is not optional
2. **Keep documentation updated** - Part of every task
3. **Follow existing patterns** - Check codebase for examples
4. **Test everything** - TDD is mandatory
5. **Reference, don't duplicate** - Point to docs for details
