# Claude Code Project Context

This document provides project-specific context and instructions for Claude Code.

## Project Overview

This is a Next.js 15 e-commerce storefront project built with:

- **Framework**: Next.js 15.1.0 with App Router
- **UI Library**: React 19 with shadcn/ui components
- **Styling**: TailwindCSS 3.x + CSS Modules
- **State Management**: Zustand 4.x
- **Data Fetching**: Apollo Client 3.x for GraphQL
- **Language**: TypeScript 5.x
- **Package Manager**: npm
- **Testing**: Jest + React Testing Library, Playwright for E2E
- **Architecture**: Domain-Driven Design (DDD)
- **Development Approach**: Test-Driven Development (TDD)

## Project Structure

```txt
src/
├── app/                    # Next.js app router pages
├── application/           # Application services layer
├── config/               # Configuration files
├── domains/              # DDD domain layer
│   ├── account/
│   ├── approval/
│   ├── commerce/
│   ├── compliance/
│   ├── content/
│   ├── logistics/
│   ├── marketing/
│   └── support/
├── infrastructure/       # External services, APIs
├── presentation/        # UI components, hooks
└── types/              # TypeScript type definitions
```

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint

# Run type checking
npm run typecheck
```

## Test-Driven Development (TDD) Guidelines

### TDD Workflow

1. **Red**: Write a failing test first
2. **Green**: Write minimal code to make the test pass
3. **Refactor**: Improve the code while keeping tests green

### Testing Structure

- Unit tests should be colocated with the code they test
- Use `.test.ts` or `.spec.ts` suffix for test files
- Integration tests go in `__tests__` directories
- E2E tests (if needed) go in `e2e/` directory at root

### Testing Conventions

```typescript
// Example test structure
describe('EntityName', () => {
  describe('methodName', () => {
    it('should handle specific scenario', () => {
      // Arrange
      // Act
      // Assert
    });
  });
});
```

### What to Test

- **Domain Layer**: Test all business logic, entities, value objects
- **Application Layer**: Test service orchestration and use cases
- **Infrastructure Layer**: Mock external dependencies, test adapters
- **Presentation Layer**: Test component behavior, not implementation

## Key Technologies

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Testing**: Jest + React Testing Library
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Re-usable UI components
- **React 19**: Latest React features

## File Naming

- **Files**: kebab-case (e.g., `product-repository.ts`)
- **Directories**: kebab-case (e.g., `value-objects/`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase for interfaces and types (e.g., `IProductRepository`, `ProductType`)

## Code Style Guidelines

1. **Always write tests first** following TDD principles
2. Use TypeScript for all new files
3. Follow DDD principles for domain logic
4. Keep components in the presentation layer
5. Use absolute imports from `@/` prefix
6. Follow existing naming conventions
7. Ensure all code passes linting and type checking
8. Maintain high test coverage (aim for >80%)

## Important Notes

- This is a clean architecture project following DDD principles
- Each domain is isolated and should not depend on other domains directly
- Use application services for orchestrating cross-domain operations
- Infrastructure layer handles all external dependencies
- **Never write production code without a failing test first**
- Tests should be fast, isolated, and deterministic
- Mock external dependencies in unit tests
- Use integration tests sparingly for critical paths
