# SMS Perkasa B2B E-commerce Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.1-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Test Coverage](https://img.shields.io/badge/coverage-80%25-green)](https://github.com/smsperkasa/smsp-storefront)
[![Version](https://img.shields.io/badge/version-2.2-blue)](https://github.com/smsperkasa/smsp-storefront/releases)
[![License](https://img.shields.io/badge/license-Private-red)](LICENSE)

Production-ready B2B e-commerce platform for steel and building materials in Indonesia, built with modern technologies and best practices.

## 🎯 Overview

SMS Perkasa revolutionizes the Indonesian steel market by addressing critical industry challenges:

- **🚢 Complex Multi-Island Logistics** - Optimized routing across Indonesia's archipelago
- **💰 Price Transparency** - Real-time pricing with market analytics
- **⚡ Efficient Procurement** - Automated workflows reducing order time by 70%
- **✅ Regulatory Compliance** - Full integration with Indonesian tax and business systems

## ✨ Key Features

### Phase 1 (Current - v2.2)

- ✅ Product catalog with advanced filtering
- ✅ Multi-language support (Bahasa Indonesia & English)
- ✅ User authentication & authorization
- ✅ Real-time inventory tracking
- ✅ Basic order management

### Coming Soon

- 🚧 Shopping cart & checkout (Phase 2)
- 🚧 Advanced analytics dashboard (Phase 3)
- 🚧 Bulk ordering & quotations (Phase 4)
- 🚧 Supplier portal (Phase 5)

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Git >= 2.x

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd smsp-storefront

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run development server
npm run dev
```txt

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Essential Commands

```bash
npm run dev          # Start development server
npm test            # Run test suite
npm run build       # Build for production
npm run storybook   # Component documentation
```

For the complete list of commands, see [Setup Guide](docs/development/setup.md#available-scripts).

## 🛠 Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Next.js 15.1 | React framework with App Router |
| **Language** | TypeScript 5.x | Type-safe development |
| **Styling** | Tailwind CSS 3.x | Utility-first CSS |
| **UI Components** | shadcn/ui | Accessible component library |
| **State Management** | Zustand 4.x | Lightweight state management |
| **Data Fetching** | Apollo Client 3.x | GraphQL client |
| **Testing** | Jest & Playwright | Unit and E2E testing |
| **Architecture** | Domain-Driven Design | Clean architecture principles |

For detailed technical stack information, see [Setup Guide](docs/development/setup.md#technical-stack).

## 🏗 Architecture

The project follows Domain-Driven Design (DDD) principles with clear separation of concerns:

```txt
src/
├── domains/        # Business logic & entities
├── application/    # Use cases & orchestration
├── infrastructure/ # External services & APIs
└── presentation/   # UI components & pages
```

For complete architecture details, see [Project Structure](docs/architecture/project-structure.md).

## 📚 Documentation

### 🔧 Development

- [**Setup Guide**](docs/development/setup.md) - Environment setup and configuration
- [**Testing Guide**](docs/development/testing-guide.md) - TDD practices and testing strategies
- [**Visual Testing**](docs/development/visual-testing.md) - Component documentation with Storybook
- [**Documentation Sync**](docs/development/documentation-sync.md) - Keeping docs consistent

### 🏛 Architecture

- [**Project Structure**](docs/architecture/project-structure.md) - Detailed folder organization

### 🚀 Deployment

- [**DigitalOcean Guide**](docs/deployment/digitalocean-guide.md) - Production deployment

### 📋 Project

- [**CLAUDE.md**](CLAUDE.md) - AI assistant guidelines
- [**CHANGELOG.md**](CHANGELOG.md) - Version history

## 🇮🇩 Indonesian Market Features

### Payment Integration

- **Virtual Accounts**: BCA, Mandiri, BNI, BRI
- **E-Wallets**: GoPay, OVO, DANA, LinkAja
- **B2B Terms**: NET 30/60/90 payment terms

### Logistics Partners

- **Shipping**: JNE, TIKI, Anteraja, SiCepat
- **Special Handling**: Heavy cargo & inter-island routing
- **Tracking**: Real-time shipment tracking

### Compliance & Validation

- **Tax**: DJP e-Faktur integration
- **Business**: NPWP/NIK verification
- **Documents**: Automated invoice generation

## 🧪 Testing

We follow Test-Driven Development (TDD) with comprehensive test coverage:

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
npm run test:e2e      # End-to-end tests
npm run test:visual   # Visual regression tests
```

See [Testing Guide](docs/development/testing-guide.md) for detailed testing practices.

## 🤝 Contributing

We welcome contributions! Please follow our guidelines:

1. Read [CLAUDE.md](CLAUDE.md) for development conventions
2. Follow TDD practices - write tests first
3. Ensure all tests pass and coverage remains > 80%
4. Update documentation for any changes

## 📈 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)
- **Core Web Vitals**: All metrics in green
- **Bundle Size**: < 200KB initial JS
- **API Response**: < 200ms average

## 🔒 Security

- OWASP Top 10 compliance
- Regular dependency updates
- Environment variable validation
- Rate limiting on all APIs
- SQL injection protection

## 📄 License

Private - SMS Perkasa © 2024. All rights reserved.

## 📞 Contact

For inquiries about this project:

- **Email**: `dev@smsperkasa.com`
- **Technical Support**: `support@smsperkasa.com`

---

Built with ❤️ by SMS Perkasa Development Team
