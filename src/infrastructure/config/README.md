# Infrastructure Configuration Module

This module provides type-safe access to configuration values for infrastructure components.

## Usage

```typescript
import { configurationService } from '@infrastructure/config';

// Get specific configuration
const dbConfig = configurationService.getDatabaseConfig();
const emailConfig = configurationService.getEmailConfig();

// Use in infrastructure components
class EmailService {
  constructor(private config = configurationService.getEmailConfig()) {
    // Initialize with type-safe config
  }
  
  async sendEmail(to: string, subject: string, body: string) {
    // Use this.config.apiKey, this.config.fromEmail, etc.
  }
}

// Check environment
if (configurationService.isProduction()) {
  // Production-specific logic
}
```

## Benefits

- **Type Safety**: All configuration values are strongly typed
- **Centralization**: Single source of truth for configuration mapping
- **Testability**: Easy to mock in tests
- **Decoupling**: Infrastructure components don't depend on env structure
- **Validation**: Leverages Zod schema validation from env.config.ts

## Available Configurations

- `getApplicationConfig()` - Core app settings
- `getDatabaseConfig()` - PostgreSQL configuration
- `getRedisConfig()` - Redis configuration
- `getStorageConfig()` - DigitalOcean Spaces
- `getEmailConfig()` - Email service settings
- `getSmsConfig()` - SMS service settings
- `getPaymentConfig()` - Payment gateway (optional)
- `getShippingConfig()` - Shipping providers (optional)
- `getSearchConfig()` - MeiliSearch settings
- `getMonitoringConfig()` - Sentry and DO monitoring
- `getAuthConfig()` - Authentication settings
- `getOAuthProvidersConfig()` - OAuth providers
- `getRateLimitConfig()` - Rate limiting settings
- `getCacheConfig()` - Cache configuration
- `getLoggingConfig()` - Logging settings
- `getAnalyticsConfig()` - Analytics configuration
- `getChatwootConfig()` - Chatwoot support
- `getFeatureFlagsConfig()` - Feature flags (optional)
- `getGraphQLConfig()` - GraphQL endpoints
- `getAllConfig()` - All configurations combined

## Testing

When testing infrastructure components that use the configuration service:

```typescript
import { ConfigurationService } from '@infrastructure/config';

describe('MyInfrastructureComponent', () => {
  it('should work with custom config', () => {
    const mockConfig = {
      apiKey: 'test-key',
      fromEmail: 'test@example.com',
      replyToEmail: 'reply@example.com',
    };
    
    const component = new MyComponent(mockConfig);
    // Test component behavior
  });
});
```