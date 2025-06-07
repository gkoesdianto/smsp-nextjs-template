# Claude Code Project Context

This document provides project-specific context and instructions for Claude Code.

## IMPORTANT: Documentation First Approach

**Before starting any task**, Claude Code should:

1. Read the relevant documentation from the `docs/` folder
2. Understand the existing patterns and conventions
3. Plan the implementation according to documented guidelines

**After completing any task**, Claude Code should:

1. Update any affected documentation
2. Create new documentation if implementing new patterns
3. Ensure documentation stays in sync with the code

## Project Overview

This is a Next.js 15 e-commerce storefront project built with:

- **Framework**: Next.js 15.1.0 with App Router
- **UI Library**: React 18 with shadcn/ui components
- **Styling**: TailwindCSS 3.x + CSS Modules
- **State Management**: Zustand 4.x
- **Data Fetching**: Apollo Client 3.x for GraphQL
- **Language**: TypeScript 5.x (no JavaScript files allowed)
- **Package Manager**: npm
- **Testing**: Jest + React Testing Library, Playwright for E2E
- **Visual Testing**: Playwright visual regression, Storybook for components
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

# Run Playwright tests
npm run test:e2e

# Run Playwright visual regression tests
npm run test:visual

# Update visual regression baselines
npm run test:visual:update

# Run Storybook locally
npm run storybook

# Build Storybook for deployment
npm run build-storybook
```

## Test-Driven Development (TDD) Guidelines

### TDD Workflow

1. **Red**: Write a failing test first
2. **Green**: Write minimal code to make the test pass
3. **Refactor**: Improve the code while keeping tests green

### Testing Structure

- Unit tests should be colocated with the code they test
- Use `.spec.ts` or `.spec.tsx` suffix for test files (standardized convention)
- Integration tests go in `__tests__` directories
- E2E tests go in `e2e/` directory at root
- Visual regression tests go in `e2e/visual/` directory
- Storybook stories use `.stories.ts` or `.stories.tsx` suffix
- Visual regression baselines stored in `.playwright/screenshots/`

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
- **Visual Regression**: Test UI consistency across changes
- **Component Stories**: Document and test all component states

## Visual Testing Guidelines

### Playwright Visual Regression

1. **Baseline Management**:
   - Baselines stored in `.playwright/screenshots/`
   - Update baselines with `npm run test:visual:update`
   - Separate baselines per viewport (desktop, tablet, mobile)
   - Review visual diffs before accepting changes

2. **Visual Test Structure**:

   ```typescript
   test('homepage visual regression', async ({ page }) => {
     await page.goto('/');
     await expect(page).toHaveScreenshot('homepage.png');
   });
   ```

3. **Viewport Testing**:
   - Desktop: 1920x1080
   - Tablet: 768x1024
   - Mobile: 375x667

### Storybook Component Documentation

1. **Story Structure**:

   ```typescript
   export default {
     title: 'Components/Button',
     component: Button,
     parameters: {
       docs: {
         description: {
           component: 'Base button component with multiple variants'
         }
       }
     }
   };
   ```

2. **Story Best Practices**:
   - Include all component states (default, loading, error, disabled)
   - Add controls for interactive props
   - Document accessibility requirements
   - Include usage examples

3. **Component Categories**:
   - `Components/` - Reusable UI components
   - `Features/` - Feature-specific components
   - `Layouts/` - Layout components
   - `Pages/` - Page-level components

## Key Technologies

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Testing**: Jest + React Testing Library
- **Visual Testing**: Playwright + Storybook
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Re-usable UI components
- **React 18**: Stable React features with concurrent rendering

## File Naming

- **Files**: kebab-case with `.ts` or `.tsx` extension (e.g., `product-repository.ts`)
- **Test Files**: kebab-case with `.spec.ts` or `.spec.tsx` suffix (e.g., `product-repository.spec.ts`)
- **Directories**: kebab-case (e.g., `value-objects/`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase for interfaces and types (e.g., `IProductRepository`, `ProductType`)

## Code Style Guidelines

1. **Always write tests first** following TDD principles
2. Use TypeScript for all files - no JavaScript files in the codebase
3. Follow DDD principles for domain logic
4. Keep components in the presentation layer
5. Use absolute imports from `@/` prefix
6. Follow existing naming conventions
7. Ensure all code passes linting and type checking
8. Maintain high test coverage (aim for >80%)
9. All test files must use `.spec.ts` or `.spec.tsx` suffix

## Documentation Guidelines for Claude Code

### Before Starting Any Task

1. **Read Relevant Documentation First**:
   - For architecture changes: Read `docs/architecture/directory-structure.md`
   - For testing work: Read `docs/development/testing-strategy.md` and `docs/development/tdd-guide.md`
   - For visual testing: Read `docs/development/visual-testing.md`
   - For deployment: Read `docs/deployment/digitalocean-guide.md`
   - For new features: Read `docs/architecture/phase-planning.md`
   - For setup: Read `docs/development/setup.md`

2. **Identify Documentation Needs**:
   - Check if documentation exists for the area you're working on
   - Note any gaps or outdated information
   - Plan documentation updates as part of your task

### After Completing Any Task

1. **Update Existing Documentation**:
   - Update any documentation that was affected by your changes
   - Ensure code examples in docs match the actual implementation
   - Update configuration examples if configs changed
   - Add new test examples if testing patterns were introduced

2. **Create New Documentation When Needed**:
   - If you implement a new pattern, document it
   - If you add a new domain or feature, create appropriate docs
   - Place documentation in the correct folder:
     - `docs/development/` - Development guides and workflows
     - `docs/architecture/` - System design and structure docs
     - `docs/deployment/` - Deployment and infrastructure docs
     - `docs/features/` - Feature-specific documentation (create if needed)

3. **Documentation Standards**:
   - Use clear, concise language
   - Include code examples that can be copy-pasted
   - Add "Last Updated" dates to docs when making significant changes
   - Follow the existing documentation structure and style

### Example Documentation Workflow

```bash
# Before starting a task
1. Read relevant docs (e.g., for adding a new domain)
   - docs/architecture/directory-structure.md
   - docs/development/tdd-guide.md

2. Complete the task following documented patterns

3. After completion:
   - Update directory-structure.md if structure changed
   - Create docs/features/new-domain-guide.md if needed
   - Update README.md documentation section with new docs
```

## Important Notes

- This is a clean architecture project following DDD principles
- Each domain is isolated and should not depend on other domains directly
- Use application services for orchestrating cross-domain operations
- Infrastructure layer handles all external dependencies
- **Never write production code without a failing test first**
- Tests should be fast, isolated, and deterministic
- Mock external dependencies in unit tests
- Use integration tests sparingly for critical paths
- **Visual Testing Requirements**:
  - All new components must have Storybook stories
  - Visual regression tests required for all user-facing changes
  - Review visual diffs before merging PRs
  - Update baselines only for intentional design changes
- **Future Enhancement**: Chromatic integration planned when project scales
