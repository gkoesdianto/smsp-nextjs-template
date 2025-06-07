# Configuration Reorganization Guide

This document describes the recent configuration reorganization implemented to improve maintainability and reduce redundancies.

## Overview of Changes

### 1. Removed Redundant Feature Flag Files

- **Deleted**: `config/constants/features.ts`
- **Deleted**: `config/constants/mvp-features.ts`
- **Deleted**: `config/features/releases/mvp.ts`
- **Reason**: Multiple definitions of the same feature flags with inconsistent values

### 2. Aligned Feature Flags with MVP Requirements

- Updated all feature definitions to match MVP scope: browsing-only, no transactions
- Commerce features now correctly show:
  - ✅ Product catalog, details, pricing, SKU display, categories, basic search
  - ❌ Shopping cart, checkout, payment gateway (Phase 2)
- Account features all disabled for MVP (Phase 2)

### 3. Reorganized Constants by Domain

Created domain-specific constant files:

- `src/domains/commerce/constants/index.ts` - Order status, payment status, product categories, pricing tiers, payment terms, delivery options
- `src/domains/account/constants/index.ts` - User roles, authentication constants
- `src/domains/logistics/constants/index.ts` - Shipping providers, package types
- `src/domains/approval/constants/index.ts` - Approval levels, thresholds

Reorganized config-level constants:

- `config/constants.ts` - App-level constants only (locale, API config, cache keys, etc.)
- `config/constants/company.ts` - Company information (name, contact, address, benefits)
- `config/constants/indonesia.ts` - Indonesian-specific constants (provinces, tax rates, etc.)
- **Removed**: `config/constants/business.ts` - Content moved to appropriate domains

### 4. Created Centralized Type Definitions

Added `config/types/index.ts` with shared interfaces:

- Environment types
- Configuration interfaces
- Feature flag types
- Common type definitions

### 5. Made Non-MVP Services Optional

Updated `config/env.config.ts` to make Phase 2+ services optional:

- Payment gateways (Midtrans)
- Shipping providers (JNE, TIKI, AnterAja)
- Tax integration (e-Faktur)
- WhatsApp Business API
- Feature flag system (Unleash)
- Business validation APIs

Updated `config/app.config.ts` to handle optional environment variables with fallbacks.

## Benefits

1. **Clarity**: Feature flags now clearly indicate MVP vs future phases
2. **Consistency**: Single source of truth for each configuration type
3. **Maintainability**: Domain-specific constants are colocated with domain code
4. **Type Safety**: Centralized type definitions improve TypeScript support
5. **Flexibility**: Optional services allow gradual feature rollout

## Usage Examples

### Importing App-Level Constants

```typescript
import { APP_CONSTANTS, CACHE_KEYS, ERROR_CODES } from '@/config';
```

### Importing Domain Constants

```typescript
import { ORDER_STATUS, PAYMENT_STATUS } from '@/domains/commerce/constants';
import { USER_ROLES } from '@/domains/account/constants';
```

### Checking Feature Flags

```typescript
import { COMMERCE_FEATURES, isCommerceFeatureEnabled } from '@/config/features';

if (isCommerceFeatureEnabled('productCatalog')) {
  // Show product catalog
}
```

## Migration Guide

If you had code importing from the old locations:

1. Replace imports from `config/constants` for domain constants:
   - `ORDER_STATUS` → Import from `@/domains/commerce/constants`
   - `USER_ROLES` → Import from `@/domains/account/constants`
   - `SHIPPING_CONSTANTS` → Import from `@/domains/logistics/constants`

2. Feature flags are now in `config/features/[domain].ts`
   - No more `FF_` prefix in the actual feature names
   - Use domain-specific feature checkers

3. Environment variables for non-MVP features are now optional
   - Ensure your `.env` files only include services you're actually using
   - The app will use empty string fallbacks for missing optional services
