# SMS Perkasa B2B E-commerce Platform

A modern B2B e-commerce platform for steel and building materials in Indonesia, built with Next.js 15 and following Domain-Driven Design principles.

## Overview

SMS Perkasa addresses critical pain points in the Indonesian steel market:

- Complex multi-island logistics
- Lack of price transparency
- Inefficient procurement processes
- Regulatory compliance challenges

## Tech Stack

- **Framework**: Next.js 15.1.0 with App Router
- **UI**: React 18 + shadcn/ui + TailwindCSS
- **Architecture**: Domain-Driven Design (DDD)
- **Infrastructure**: DigitalOcean (Southeast Asia)
- **Language**: TypeScript 5.x
- **Testing**: Jest + React Testing Library + Playwright (TDD)
- **Visual Testing**: Playwright visual regression + Storybook

## Project Structure

```txt
src/
├── domains/          # Domain layer - pure business logic
├── application/      # Use cases, commands, queries, DTOs
├── infrastructure/   # External integrations, repositories
├── presentation/     # UI components, pages, API routes
├── types/           # Shared TypeScript type definitions
└── config/          # Application configuration
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd smsp-storefront
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:visual` - Run visual regression tests
- `npm run test:visual:update` - Update visual regression baselines
- `npm run storybook` - Start Storybook dev server
- `npm run build-storybook` - Build Storybook for deployment

## Documentation

### Development

- [Setup Guide](docs/development/setup.md) - Detailed setup instructions
- [Testing Strategy](docs/development/testing-strategy.md) - Testing guidelines
- [TDD Guide](docs/development/tdd-guide.md) - Test-Driven Development guide
- [Visual Testing](docs/development/visual-testing.md) - Visual regression testing

### Architecture

- [Directory Structure](docs/architecture/directory-structure.md) - Project organization
- [Phase Planning](docs/architecture/phase-planning.md) - Development roadmap
- [Refactoring Analysis](docs/architecture/refactoring-analysis.md) - Structure migration

### Deployment

- [DigitalOcean Guide](docs/deployment/digitalocean-guide.md) - Deployment instructions

### Project

- [CLAUDE.md](CLAUDE.md) - AI assistant guidelines
- [CHANGELOG.md](CHANGELOG.md) - Version history

## Features

The platform uses a domain-based feature flag system for agile development and gradual rollouts:

### Commerce Domain

- [ ] Product catalog with real-time inventory
- [ ] Advanced search with Elasticsearch
- [ ] Shopping cart with persistence
- [ ] Checkout and order management
- [ ] Request for Quote (RFQ) system
- [ ] Bulk pricing and tiered discounts

### Account Management

- [ ] User authentication (Email/Google/Phone)
- [ ] Individual vs Company accounts
- [ ] Account upgrade workflows
- [ ] Multi-user company management
- [ ] Role-based permissions (RBAC)
- [ ] Credit limit management

### Content & Marketing

- [ ] Blog/CMS system
- [ ] Career postings
- [ ] Marketing campaign management
- [ ] A/B testing framework
- [ ] Lead capture and scoring
- [ ] Email marketing integration

### Customer Support

- [ ] Live chat (Chatwoot integration)
- [ ] WhatsApp Business API
- [ ] Support ticket system
- [ ] FAQ management
- [ ] Agent assignment and routing

### Compliance & Logistics

- [ ] Indonesian tax calculation (PPN)
- [ ] E-Faktur integration
- [ ] Certificate management (SNI)
- [ ] Multi-warehouse inventory
- [ ] Inter-island shipping optimization
- [ ] Carrier integration (JNE, TIKI, Anteraja)

### Analytics & Monitoring

- [ ] Google Analytics 4 integration
- [ ] Custom event tracking
- [ ] Conversion monitoring
- [ ] Performance metrics
- [ ] User behavior analytics

### Feature Management

Enable features independently via environment variables:

```bash
# Enable payment gateway in staging
FEATURE_OVERRIDES='{"FF_PAYMENT_GATEWAY":true}' npm run dev
```

Features are organized by domain in `config/features/`:

- `commerce.js` - Product, cart, checkout features
- `accounts.js` - Authentication and user management
- `content.js` - CMS and blog features
- `marketing.js` - Campaign and lead management
- `support.js` - Chat and ticket features
- `compliance.js` - Tax and regulatory features
- `logistics.js` - Shipping and inventory features
- `analytics.js` - Tracking and reporting features

## Indonesian Market Features

- **Payment Methods**: Virtual Accounts (BCA, Mandiri, BNI), E-wallets (GoPay, OVO, DANA)
- **Shipping**: JNE, TIKI, Anteraja with inter-island routing
- **Tax Compliance**: DJP e-Faktur integration
- **Business Validation**: NPWP/NIK verification
- **Language**: Bahasa Indonesia & English

## Development Guidelines

- **Architecture**: Follow DDD principles
- **Testing**: TDD with minimum 80% coverage
- **Visual Testing**: All UI changes require visual regression tests
- **Component Documentation**: All components must have Storybook stories
- **Code Style**: Functional components, TypeScript strict mode
- **Git Flow**: feature → develop → main
- **Mobile First**: Responsive design priority
- **PR Requirements**:
  - All tests passing (unit, E2E, visual)
  - Visual diffs reviewed and approved
  - Storybook stories for new components

## Contributing

Please read [CLAUDE.md](CLAUDE.md) for development guidelines and conventions.

## License

Private - SMS Perkasa © 2024

## Contact

For more information about this project, please contact the SMS Perkasa development team.
