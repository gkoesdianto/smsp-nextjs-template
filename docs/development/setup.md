# 🚀 SMS Perkasa Storefront - Development Setup Guide

This guide will help you set up the SMS Perkasa storefront development environment. The storefront is a **stateless Next.js application** that consumes data from backend microservices.

## 📋 Prerequisites

### Required Software
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: Latest version
- **Docker**: For Redis (caching/sessions)
- **VS Code**: Recommended editor

### Optional but Recommended
- **Redis Desktop Manager**: For cache inspection
- **Postman/Insomnia**: For API testing
- **React Developer Tools**: Browser extension

## 🛠️ Initial Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/smsp-storefront.git
cd smsp-storefront
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the project root:

```bash
# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=SMS Perkasa
APP_SECRET=your-secret-key-min-32-chars-for-development

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:4000/graphql
NEXT_PUBLIC_REST_API_URL=http://localhost:4000/api

# Redis (for sessions and caching)
REDIS_URL=redis://localhost:6379

# Email Service (for contact forms)
SENDGRID_API_KEY=your-sendgrid-api-key
EMAIL_FROM=noreply@smsperkasa.com
EMAIL_REPLY_TO=support@smsperkasa.com

# Feature Flags (optional overrides)
NEXT_PUBLIC_FF_COMMERCE_SHOPPING_CART=false
NEXT_PUBLIC_FF_COMMERCE_CHECKOUT=false

# Development Tools
LOG_LEVEL=debug
```

### 4. Start Redis (Docker)

Create a `docker-compose.dev.yml` file:

```yaml
version: '3.8'
services:
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes

volumes:
  redis_data:
```

Start Redis:
```bash
docker-compose -f docker-compose.dev.yml up -d
```

### 5. Verify Setup
```bash
# Check Node version
node --version

# Check npm version
npm --version

# Test Redis connection
docker exec -it $(docker ps -qf "name=redis") redis-cli ping
# Should return: PONG
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The application will be available at http://localhost:3000

### Production Build (Local Testing)
```bash
npm run build
npm start
```

## 🧪 Testing Setup

### Run All Tests
```bash
npm test
```

### Test-Driven Development (TDD) Mode
```bash
npm run test:watch
```

### E2E Testing Setup
```bash
# Install Playwright browsers
npm run playwright:install

# Run E2E tests
npm run test:e2e

# Run with UI mode
npm run test:e2e:ui
```

### Visual Regression Testing
```bash
# Run visual tests
npm run test:visual

# Update baselines
npm run test:visual:update
```

## 📚 Storybook Setup

### Start Storybook
```bash
npm run storybook
```
Storybook will be available at http://localhost:6006

### Build Storybook
```bash
npm run build-storybook
```

## 🔌 Backend API Connection

The storefront expects backend services to be running. For local development, you have several options:

### Option 1: Mock API (Recommended for Frontend Development)
The project includes MSW (Mock Service Worker) for API mocking:

```typescript
// Start with mocked APIs
npm run dev:mock
```

### Option 2: Local Backend Services
If you have access to the backend services:

1. Start the backend services locally
2. Update `.env.local` with correct API endpoints
3. Ensure CORS is configured for http://localhost:3000

### Option 3: Staging API
Connect to staging backend (requires VPN/access):

```bash
NEXT_PUBLIC_API_URL=https://api.staging.smsperkasa.com/graphql
```

## 🛠️ VS Code Setup

### Recommended Extensions
Create `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "dsznajder.es7-react-js-snippets",
    "apollographql.vscode-apollo",
    "Prisma.prisma",
    "mikestead.dotenv",
    "ms-playwright.playwright"
  ]
}
```

### VS Code Settings
Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

## 🔧 Troubleshooting

### Common Issues

#### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

#### Redis Connection Failed
```bash
# Check if Redis is running
docker ps

# Restart Redis
docker-compose -f docker-compose.dev.yml restart redis
```

#### TypeScript Errors
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm run typecheck
```

#### Test Failures
```bash
# Clear Jest cache
npm test -- --clearCache

# Run tests with verbose output
npm test -- --verbose
```

## 📦 Package Scripts Reference

```json
{
  "dev": "Start development server",
  "build": "Build for production",
  "start": "Start production server",
  "test": "Run all tests",
  "test:watch": "Run tests in watch mode (TDD)",
  "test:coverage": "Generate test coverage report",
  "test:e2e": "Run Playwright E2E tests",
  "test:visual": "Run visual regression tests",
  "lint": "Run ESLint",
  "typecheck": "Run TypeScript compiler checks",
  "storybook": "Start Storybook server"
}
```

## 🎯 Next Steps

1. **Explore the Codebase**
   - Review `docs/architecture/project-structure-revised.md`
   - Check example components in `src/presentation/components`

2. **Start with TDD**
   - Pick a simple component
   - Write tests first
   - Implement to make tests pass

3. **Review Storybook**
   - See existing component documentation
   - Add stories for new components

4. **Check Feature Flags**
   - Review `config/features/` for available features
   - Enable/disable features for testing

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Storybook Documentation](https://storybook.js.org/)
- [Apollo Client Docs](https://www.apollographql.com/docs/react/)

## 🤝 Getting Help

- Check `docs/` folder for detailed guides
- Review existing tests for patterns
- Consult `CLAUDE.md` for AI assistance guidelines
- Ask the team in Slack #frontend channel