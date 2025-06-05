# SMS Perkasa B2B E-commerce Platform - Claude Assistant Guide

## Project Overview

SMS Perkasa is a B2B e-commerce platform for steel and building materials in Indonesia. The platform addresses critical pain points in the Indonesian steel market: complex multi-island logistics, lack of price transparency, and inefficient procurement processes.

## Tech Stack

- **Framework**: Next.js 15.1.0 with App Router
- **UI Library**: React 18 with shadcn/ui components
- **Styling**: TailwindCSS 3.x + CSS Modules
- **State Management**: Zustand 4.x
- **Data Fetching**: Apollo Client 3.x for GraphQL
- **Language**: TypeScript 5.x
- **Package Manager**: npm
- **Testing**: Jest + React Testing Library, Playwright for E2E

## Architecture Overview

### Domain-Driven Design (DDD)

The project follows DDD architecture with these bounded contexts:

- **Account Domain**: User management, authentication, company accounts
- **Commerce Domain**: Products, orders, quotes, shopping cart
- **Approval Domain**: Workflows, budgets, multi-user approvals
- **Compliance Domain**: Tax (e-Faktur), certificates, regulations
- **Logistics Domain**: Shipping, warehouses, inter-island routing
- **Support Domain**: Chat (Chatwoot), tickets, customer service
- **Content Domain**: Blog, careers, company information
- **Marketing Domain**: Campaigns, leads, landing pages

### Directory Structure

```txt
src/
├── domains/          # Domain layer - pure business logic
├── application/      # Use cases, commands, queries, DTOs
├── infrastructure/   # External integrations, repositories
├── presentation/     # UI components, pages, API routes
└── types/            # Shared TypeScript type definitions
```

## Development Methodology: Test-Driven Development (TDD)

### TDD Principles

1. **Red-Green-Refactor Cycle**: Write failing tests first, implement code to pass, then refactor
2. **Test Coverage Goals**: 100% for critical business logic, 80%+ overall
3. **Test Organization**: Tests mirror source structure in `__tests__` directories

### Testing Requirements

- **Unit Tests**: All domain entities, value objects, business logic
- **Integration Tests**: API endpoints, database operations, external services
- **E2E Tests**: Critical user journeys (registration, ordering, checkout)
- **Performance Tests**: < 3s page load, < 500ms search response

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build production bundle
npm run start     # Start production server
npm run lint      # Run ESLint
npm test          # Run tests
npm run test:e2e  # Run E2E tests
```

## Key Conventions

### File Naming

- **Files**: kebab-case (e.g., `product-repository.ts`)
- **Directories**: kebab-case (e.g., `value-objects/`)
- **Components**: PascalCase folders (e.g., `ProductGrid/`)
- **Types**: PascalCase for interfaces and types (e.g., `IProductRepository`, `ProductType`)

### Code Style

- Use functional components with hooks and proper TypeScript types
- Follow DDD patterns for business logic with strict typing
- Keep components focused and testable
- No hardcoded values - use config/constants
- Define interfaces for all domain entities and DTOs
- Use type guards for runtime type checking
- Prefer interfaces over type aliases for object shapes

### Git Workflow

- Main branch: main
- Development branch: develop
- Feature branch: feature/
- Commit with clear, descriptive messages
- Always run tests before committing

## Security Considerations

- Input validation at all layers
- NPWP/KTP validation for Indonesian compliance
- Secure payment gateway integration
- No sensitive data in logs
- Environment variables for configuration

## TypeScript Guidelines

### Type Definition Strategy

- **Domain Layer**: Strict types for all entities, value objects, and aggregates
- **Application Layer**: DTOs with validation decorators
- **Infrastructure Layer**: Type-safe repository interfaces
- **Presentation Layer**: Typed props for all components

## Notes for Development

- Start simple, add complexity gradually
- Focus on user experience and SEO
- Mobile-first approach
- Keep domain logic pure and testable with strong types
- Use feature flags for progressive rollout
- Leverage TypeScript for better IDE support and catch errors early
