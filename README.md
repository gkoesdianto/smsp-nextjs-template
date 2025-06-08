# Next.js DDD/TDD Template

A comprehensive Next.js template with Domain-Driven Design (DDD) architecture, Test-Driven Development (TDD) practices, and production-ready infrastructure setup.

## Features

- **Next.js 15** with App Router and Turbopack
- **Domain-Driven Design** architecture
- **Test-Driven Development** workflow with Jest and Playwright
- **TypeScript** with strict type checking
- **Tailwind CSS** for styling
- **Storybook** for component documentation
- **Production-ready** infrastructure (health checks, rate limiting, caching)
- **Environment validation** with Zod
- **Feature flags** for gradual rollouts
- **Comprehensive testing** setup (unit, integration, E2E, visual regression)

## Quick Start

1. **Use this template**
   ```bash
   # Clone the template
   git clone https://github.com/gkoesdianto/smsp-nextjs-template.git my-project
   cd my-project
   
   # Remove template git history
   rm -rf .git
   git init
   
   # Install dependencies
   npm install
   ```

2. **Set up environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── domains/          # Business logic (entities, value objects, services)
├── application/      # Use cases and orchestration
├── infrastructure/   # External services (DB, APIs, cache, etc.)
└── presentation/     # UI components, layouts, and pages
```

## Available Scripts

### Development
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Run production build

### Testing
- `npm test` - Run all tests
- `npm run test:watch` - Watch mode for TDD
- `npm run test:coverage` - Check coverage (target: >80%)
- `npm run test:e2e` - Playwright E2E tests
- `npm run test:visual` - Visual regression tests

### Code Quality
- `npm run lint` - ESLint check
- `npm run typecheck` - TypeScript type checking
- `npm run storybook` - Component documentation

## Architecture Guidelines

### Domain-Driven Design
Each domain is self-contained with clear boundaries:
- **Entities**: Core business objects
- **Value Objects**: Immutable domain concepts
- **Services**: Domain business logic
- **Repositories**: Data access interfaces

### Test-Driven Development
1. Write failing tests first
2. Implement minimal code to pass
3. Refactor with confidence

### Feature Flags
Control feature rollouts with domain-based toggles:
```typescript
import { isCommerceFeatureEnabled } from '@/config/features';

if (isCommerceFeatureEnabled('shoppingCart')) {
  // Feature code
}
```

## Production Features

- **Health Checks**: `/health`, `/health/ready`, `/health/live`
- **Rate Limiting**: Token bucket and sliding window strategies
- **Caching**: Multi-provider support (Redis, memory, CDN)
- **Monitoring**: Sentry integration ready
- **Database Migrations**: Version-controlled schema changes

## Customization

1. **Update package.json**
   - Change `name` to your project name
   - Update `description`

2. **Configure domains**
   - Add your business domains in `src/domains/`
   - Update feature flags in `config/features/`

3. **Set up infrastructure**
   - Configure database in `infrastructure/database/`
   - Set up external services as needed

## Best Practices

- **No `any` types** - Use proper typing or `unknown`
- **Coverage requirements** - 80% overall, 90% for domain layer
- **Absolute imports** - Use `@/` prefix
- **Colocated tests** - Keep `.spec.ts` files next to source
- **Migration safety** - Always test on a copy first

## Contributing

This is a template repository. To contribute improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT - Feel free to use this template for any project