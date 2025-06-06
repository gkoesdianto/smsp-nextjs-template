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

```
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

- [Setup Guide](docs/SETUP.md) - Detailed setup instructions
- [CLAUDE.md](CLAUDE.md) - AI assistant guidelines
- [CHANGELOG.md](CHANGELOG.md) - Version history

## Features (Planned)

### Phase 1: MVP (Current)
- [ ] Static product catalog
- [ ] Company information pages
- [ ] Product search and filtering
- [ ] Mobile-responsive design
- [ ] SEO optimization

### Phase 2: Content & Search
- [ ] Blog/CMS system
- [ ] Advanced search with Elasticsearch
- [ ] Marketing landing pages
- [ ] Email marketing integration

### Phase 3: Customer Support
- [ ] Live chat (Chatwoot)
- [ ] WhatsApp Business integration
- [ ] Support ticket system
- [ ] FAQ management

### Phase 4: E-commerce
- [ ] User authentication
- [ ] Shopping cart
- [ ] Order management
- [ ] Payment integration (Midtrans)
- [ ] Multi-user company accounts

### Phase 5: Advanced Features
- [ ] Approval workflows
- [ ] Budget management
- [ ] Tax compliance (e-Faktur)
- [ ] Multi-warehouse inventory
- [ ] Analytics dashboard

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