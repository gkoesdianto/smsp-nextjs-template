# SMS Perkasa B2B Platform - Refactoring Analysis

## Current vs Target Structure Comparison

This document analyzes the differences between the current codebase structure and the target structure defined in the architecture documentation.

## Key Differences Summary

### 1. Root Directory Organization

**Missing Directories:**

- `.husky/` - Git hooks for TDD enforcement
- `.docker/` - Docker configurations for different environments
- `.digitalocean/` - DigitalOcean deployment configs
- `.playwright/` - Visual regression baselines and fixtures
- `config/` - Should be at root level, not inside src/
- `scripts/` - Utility scripts for various tasks
- `monitoring/` - Monitoring configurations
- `.vscode/` - VSCode team settings

**Existing but Different:**

- `config/` - Currently inside `src/`, should be at root level
- `.storybook/` - Exists but minimal configuration
- `.github/` - Has workflows but needs more (CI/CD, security, performance)

### 2. Config Directory Structure

**Current Location:** `/src/config/`
**Target Location:** `/config/`

**Missing in Config:**

- `constants/` subdirectory with organized constants
  - `api.js`
  - `features.js`
  - `mvp-features.js`
  - `business.js`
  - `indonesia.js`
- `environment/` subdirectory
  - `.env.test`
  - `.env.staging`
  - `.env.production`
  - `schema.js` for environment validation
- `features/` - Feature flag system
  - Domain-specific feature files
  - Release-based groupings

### 3. Source Directory (`src/`) Organization

**Missing Domains:**

- `shared/` domain for shared kernel
  - `types/`
  - `specifications/`
  - `utils/indonesia/` - Indonesian-specific utilities

**Domain Structure Issues:**

- No test files colocated with source files
- Empty domain directories (no actual implementations)
- Missing `events/` and `exceptions/` subdirectories
- No specific entity implementations

**Application Layer:**

- Currently empty, needs use case implementations

**Infrastructure Layer:**

- Currently empty, needs:
  - `repositories/` - Repository implementations
  - `integrations/` - External service integrations
  - `search/` - Search infrastructure
  - `seo/` - SEO infrastructure
  - `analytics/` - Analytics infrastructure
  - `pwa/` - PWA infrastructure

**Presentation Layer:**

- Missing proper component organization:
  - `features/` - Feature components by domain
  - `shared/` - Shared components
  - `ui/` - Base UI components
- Missing `hooks/` directory
- Only has one Button component

### 4. Testing Structure

**Current Testing:**

- Tests in separate `__tests__` directory
- Only one component test (Button)
- E2E tests exist but minimal
- No visual regression baselines

**Target Testing (TDD):**

- Tests colocated with source files
- Every source file should have corresponding test
- Visual regression baselines in `.playwright/screenshots/`
- Storybook stories for all components

### 5. Public Directory

**Missing:**

- `manifest.json` - PWA manifest
- `service-worker.js` - PWA service worker
- `.well-known/security.txt` - Security file
- Organized subdirectories:
  - `icons/socmed/`
  - `icons/categories/`
  - `images/` with feature organization
  - `documents/` for terms and certificates
  - `locales/` for i18n

### 6. Documentation

**Missing:**

- `TESTING.md` - Testing guidelines
- Enhanced docs structure:
  - `development/` subdirectory
  - `architecture/` subdirectory
  - `deployment/` subdirectory

### 7. Build & Deployment

**Missing:**

- `Dockerfile` at root
- `docker-compose.test.yml`
- `Makefile` for common commands
- Deployment scripts in `scripts/deploy/`

## File Naming Convention Issues

**Current:** Mixed naming (some TypeScript files with `.ts` extension)
**Target:** All JavaScript files should use `.js` extension with kebab-case

## Priority Refactoring Tasks

### Phase 1: Critical Structure

1. Move `config/` from `src/` to root
2. Create missing root directories
3. Set up feature flag system
4. Create `.husky/` for git hooks

### Phase 2: Testing Infrastructure

1. Colocate test files with source
2. Set up visual regression baselines
3. Create test utilities and factories
4. Add Storybook stories for components

### Phase 3: Domain Implementation

1. Implement domain entities with tests
2. Create value objects with validation
3. Add domain services
4. Set up shared kernel

### Phase 4: Infrastructure Layer

1. Implement repositories
2. Add external integrations
3. Set up search, SEO, analytics
4. Implement PWA features

### Phase 5: Presentation Enhancement

1. Organize components by feature
2. Create shared components
3. Add hooks with tests
4. Enhance Storybook documentation

## Migration Strategy

1. **Start with non-breaking changes** (new directories, new files)
2. **Move config gradually** with proper imports
3. **Implement TDD** for all new code
4. **Refactor existing code** with tests first
5. **Update imports** as structure changes
6. **Validate with CI/CD** at each step
