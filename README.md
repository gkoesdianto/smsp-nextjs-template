# PT. Sumber Makmur Surya Perkasa - B2B Storefront

[![Next.js](https://img.shields.io/badge/Next.js-15.1-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Test Coverage](https://img.shields.io/badge/coverage-80%25-green)](https://github.com/smsperkasa/smsp-storefront)
[![Architecture](https://img.shields.io/badge/architecture-stateless-brightgreen)](docs/architecture/project-structure.md)
[![License](https://img.shields.io/badge/license-Private-red)](LICENSE)

Modern B2B storefront for steel and building materials in Indonesia. A **stateless, API-first application** that delivers exceptional user experience without managing business data.

## 🎯 Overview

PT. Sumber Makmur Surya Perkasa Storefront is the customer-facing interface for Indonesia's leading steel and building materials B2B platform. Built as a stateless Next.js application, it consumes data from backend microservices to provide:

- **🚀 Lightning-Fast Performance** - Optimized for Indonesian network conditions
- **📱 Mobile-First Experience** - Designed for field workers and on-site usage
- **🌐 Offline Capability** - Browse products even without connectivity
- **🔄 Real-Time Data** - Live inventory and pricing from backend APIs
- **🇮🇩 Localized Experience** - Built specifically for Indonesian B2B market

## ✨ Key Features

### Phase 1 - MVP (Current)
- ✅ Product catalog with real-time inventory
- ✅ Multi-language support (Bahasa Indonesia & English)
- ✅ Company information pages
- ✅ Contact forms with WhatsApp integration
- ✅ Mobile-optimized responsive design
- ✅ Basic search functionality
- ✅ SEO optimization

### Coming Soon
- 🚧 Advanced search with Meilisearch (Phase 2)
- 🚧 Blog and content management (Phase 2)
- 🚧 Live chat support (Phase 3)
- 🚧 Shopping cart & checkout (Phase 4)
- 🚧 Multi-user company accounts (Phase 5)

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker (for Redis)
- Git >= 2.x

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/smsp-storefront.git
cd smsp-storefront

# Install dependencies
npm install

# Start Redis (for caching/sessions)
docker-compose -f docker-compose.dev.yml up -d

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API endpoints

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Essential Commands

```bash
npm run dev             # Start development server with Turbopack
npm run build           # Build for production
npm start               # Run production build
npm test               # Run all tests
npm run test:watch     # TDD watch mode
npm run storybook      # Component documentation
npm run test:visual    # Visual regression tests
```

## 🏗️ Architecture

This is a **stateless storefront** that consumes backend APIs:

```
┌─────────────────────────────────────────┐
│         Frontend (This Repository)      │
│                                         │
│  Next.js 15 / React 18 / TypeScript     │
│  ├── No Database                        │
│  ├── Redis (Sessions & Cache Only)      │
│  └── All Data from APIs                 │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│         Backend Microservices           │
│                                         │
│  ├── Product Service                    │
│  ├── Inventory Service                  │
│  ├── User Service                       │
│  ├── Order Service                      │
│  ├── Payment Service                    │
│  └── Search Service (Meilisearch)       │
└─────────────────────────────────────────┘
```

### Key Principles
- **No Local Data Storage**: All business data comes from APIs
- **Caching Strategy**: Redis for sessions and API response caching
- **Offline Support**: Service workers and browser caching
- **API-First**: GraphQL with Apollo Client
- **Domain-Driven Design**: Clear separation of concerns

For detailed architecture information, see [Project Structure](docs/architecture/project-structure.md).

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Next.js 15.1 | React framework with App Router |
| **Language** | TypeScript 5.x | Type-safe development |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **UI Components** | shadcn/ui | Accessible component library |
| **State Management** | Zustand | Lightweight client state |
| **Data Fetching** | Apollo Client | GraphQL API consumption |
| **Caching** | Redis | Sessions and API caching |
| **Testing** | Jest, Playwright | Comprehensive testing |
| **Documentation** | Storybook | Component documentation |

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router pages
├── domains/          # Business logic (DDD)
├── application/      # Use cases
├── infrastructure/   # External integrations
└── presentation/     # UI components
```

## 🧪 Testing

We follow **Test-Driven Development (TDD)** with comprehensive coverage:

```bash
# Run all tests
npm test

# TDD watch mode
npm run test:watch

# Coverage report (target: >80%)
npm run test:coverage

# E2E tests
npm run test:e2e

# Visual regression tests
npm run test:visual
```

### Testing Stack
- **Unit Tests**: Jest + React Testing Library
- **API Mocking**: Mock Service Worker (MSW)
- **E2E Tests**: Playwright
- **Visual Tests**: Playwright (already configured)

See [Testing Guide](docs/development/testing-guide.md) for detailed practices.

## 🚀 Deployment

Optimized for **DigitalOcean App Platform**:

### Infrastructure
- **App**: Stateless Next.js application
- **Cache**: Managed Redis (sessions only)
- **CDN**: DigitalOcean Spaces
- **Region**: Singapore (SGP1)

### Quick Deploy
```bash
# Production deployment
doctl apps create --spec .digitalocean/app.yaml

# Or use GitHub integration for auto-deploy
```

See [Deployment Guide](docs/deployment/digitalocean-guide.md) for detailed instructions.

## 🇮🇩 Indonesian Market Features

### Localization
- **Languages**: Bahasa Indonesia & English
- **Currency**: IDR formatting with proper separators
- **Phone**: Indonesian format validation
- **Documents**: NPWP/NIK validation utilities

### Integrations
- **WhatsApp Business**: Direct product inquiries
- **Payment Gateways**: Midtrans integration ready
- **Logistics**: Multi-island shipping calculations

## 📊 Performance

### Targets
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Lighthouse Score**: 90+
- **Bundle Size**: < 200KB initial

### Optimization
- Server-side rendering for SEO pages
- Static generation for product catalog
- Edge caching with CDN
- Progressive Web App capabilities

## 🔒 Security

- **No Local Data**: Stateless architecture
- **API Authentication**: JWT with secure storage
- **Rate Limiting**: Redis-based protection
- **Headers**: CSP, HSTS, X-Frame-Options
- **Input Validation**: Zod schemas

## 📚 Documentation

- [Setup Guide](docs/development/setup.md) - Get started quickly
- [Testing Guide](docs/development/testing-guide.md) - TDD practices
- [Architecture](docs/architecture/project-structure.md) - Project structure
- [Deployment](docs/deployment/digitalocean-guide.md) - Production deployment
- [CLAUDE.md](CLAUDE.md) - AI assistant guidelines

## 🤝 Contributing

1. Follow TDD - write tests first
2. Maintain >80% test coverage
3. Use conventional commits
4. Update documentation
5. Run `npm run lint` and `npm run typecheck`

## 📄 License

Private - PT. Sumber Makmur Surya Perkasa © 2025. All rights reserved.

## 📞 Contact

- **Development Team**: dev@smsperkasa.com
- **Technical Support**: support@smsperkasa.com

---

Built with ❤️ for the Indonesian steel industry