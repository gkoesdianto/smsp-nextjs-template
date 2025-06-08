import { ConfigurationService } from './configuration-service';

// Mock the env config
jest.mock('@config/env.config', () => ({
  env: {
    NODE_ENV: 'test',
    NEXT_PUBLIC_APP_URL: 'https://test.example.com',
    NEXT_PUBLIC_APP_NAME: 'Test App',
    NEXT_PUBLIC_APP_VERSION: '1.0.0',
    APP_SECRET: 'test-secret-key-minimum-32-characters-long',
    DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
    DATABASE_POOL_MIN: 2,
    DATABASE_POOL_MAX: 10,
    REDIS_URL: 'redis://localhost:6379',
    REDIS_TLS_ENABLED: false,
    DO_SPACES_KEY: 'test-key',
    DO_SPACES_SECRET: 'test-secret',
    DO_SPACES_ENDPOINT: 'https://test.digitaloceanspaces.com',
    DO_SPACES_REGION: 'sgp1',
    DO_SPACES_BUCKET: 'test-bucket',
    NEXT_PUBLIC_CDN_URL: 'https://cdn.test.com',
    SENDGRID_API_KEY: 'test-sendgrid-key',
    EMAIL_FROM: 'test@example.com',
    EMAIL_REPLY_TO: 'reply@example.com',
    ZENZIVA_API_KEY: 'test-zenziva-key',
    ZENZIVA_API_URL: 'https://api.zenziva.net',
    SMS_SENDER_ID: 'TEST',
    MIDTRANS_SERVER_KEY: 'test-server-key',
    MIDTRANS_CLIENT_KEY: 'test-client-key',
    MIDTRANS_MERCHANT_ID: 'test-merchant',
    MIDTRANS_ENVIRONMENT: 'sandbox',
    MIDTRANS_NOTIFICATION_URL: 'https://test.com/payment/notification',
    NEXT_PUBLIC_MIDTRANS_SNAP_URL: 'https://app.sandbox.midtrans.com/snap/v1/transactions',
    JNE_API_KEY: 'test-jne-key',
    JNE_API_URL: 'https://api.jne.co.id',
    JNE_ACCOUNT_NUMBER: '12345',
    MEILISEARCH_HOST: 'http://localhost:7700',
    MEILISEARCH_API_KEY: 'test-meili-key',
    NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY: 'test-search-key',
    SENTRY_DSN: 'https://test@sentry.io/123',
    SENTRY_ORG: 'test-org',
    SENTRY_PROJECT: 'test-project',
    SENTRY_AUTH_TOKEN: 'test-token',
    SENTRY_ENVIRONMENT: 'test',
    DO_MONITORING_TOKEN: 'test-monitoring-token',
    DO_METRICS_ENDPOINT: 'https://metrics.do.com',
    NEXTAUTH_URL: 'https://test.example.com',
    NEXTAUTH_SECRET: 'test-nextauth-secret-minimum-32-chars',
    JWT_SECRET: 'test-jwt-secret-minimum-32-characters',
    GOOGLE_CLIENT_ID: 'test-google-client',
    GOOGLE_CLIENT_SECRET: 'test-google-secret',
    RATE_LIMIT_WINDOW_MS: 900000,
    RATE_LIMIT_MAX_REQUESTS: 100,
    SESSION_COOKIE_NAME: 'test-session',
    SESSION_TIMEOUT_MINUTES: 30,
    CACHE_TTL_SECONDS: 300,
    CACHE_MAX_ITEMS: 1000,
    LOG_LEVEL: 'debug',
    LOG_FORMAT: 'json',
    GOOGLE_ANALYTICS_ID: 'GA-12345',
    FACEBOOK_PIXEL_ID: 'FB-12345',
    CHATWOOT_API_URL: 'https://app.chatwoot.com',
    CHATWOOT_API_KEY: 'test-chatwoot-key',
    NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN: 'test-website-token',
    NEXT_PUBLIC_CHATWOOT_BASE_URL: 'https://app.chatwoot.com',
    GRAPHQL_ENDPOINT: 'https://api.test.com/graphql',
    NEXT_PUBLIC_GRAPHQL_ENDPOINT: 'https://api.test.com/graphql',
    GRAPHQL_ADMIN_SECRET: 'test-admin-secret',
    CORS_ALLOWED_ORIGINS: 'https://test.com,https://app.test.com',
  },
  isProduction: false,
  isDevelopment: false,
  isTest: true,
}));

describe('ConfigurationService', () => {
  let configService: ConfigurationService;

  beforeEach(() => {
    jest.resetModules();
    configService = new ConfigurationService();
  });

  describe('getApplicationConfig', () => {
    it('should return application configuration', () => {
      const config = configService.getApplicationConfig();
      
      expect(config).toEqual({
        nodeEnv: 'test',
        appUrl: 'https://test.example.com',
        appName: 'Test App',
        appVersion: '1.0.0',
        appSecret: 'test-secret-key-minimum-32-characters-long',
        corsAllowedOrigins: ['https://test.com', 'https://app.test.com'],
      });
    });
  });

  describe('getDatabaseConfig', () => {
    it('should return database configuration', () => {
      const config = configService.getDatabaseConfig();
      
      expect(config).toEqual({
        url: 'postgresql://test:test@localhost:5432/test',
        poolMin: 2,
        poolMax: 10,
        ssl: undefined,
      });
    });
  });

  describe('getRedisConfig', () => {
    it('should return Redis configuration', () => {
      const config = configService.getRedisConfig();
      
      expect(config).toEqual({
        url: 'redis://localhost:6379',
        tlsEnabled: false,
      });
    });
  });

  describe('getStorageConfig', () => {
    it('should return storage configuration', () => {
      const config = configService.getStorageConfig();
      
      expect(config).toEqual({
        accessKey: 'test-key',
        secretKey: 'test-secret',
        endpoint: 'https://test.digitaloceanspaces.com',
        region: 'sgp1',
        bucket: 'test-bucket',
        cdnUrl: 'https://cdn.test.com',
      });
    });
  });

  describe('getEmailConfig', () => {
    it('should return email configuration', () => {
      const config = configService.getEmailConfig();
      
      expect(config).toEqual({
        apiKey: 'test-sendgrid-key',
        fromEmail: 'test@example.com',
        replyToEmail: 'reply@example.com',
      });
    });
  });

  describe('getSmsConfig', () => {
    it('should return SMS configuration', () => {
      const config = configService.getSmsConfig();
      
      expect(config).toEqual({
        apiKey: 'test-zenziva-key',
        apiUrl: 'https://api.zenziva.net',
        senderId: 'TEST',
      });
    });
  });

  describe('getPaymentConfig', () => {
    it('should return payment configuration when available', () => {
      const config = configService.getPaymentConfig();
      
      expect(config).toEqual({
        serverKey: 'test-server-key',
        clientKey: 'test-client-key',
        merchantId: 'test-merchant',
        environment: 'sandbox',
        notificationUrl: 'https://test.com/payment/notification',
        snapUrl: 'https://app.sandbox.midtrans.com/snap/v1/transactions',
      });
    });

    it('should return undefined when payment config is not available', () => {
      // Reset modules to ensure fresh import
      jest.resetModules();
      
      // Create env mock without payment keys
      const mockEnvWithoutPayment = {
        NODE_ENV: 'test',
        NEXT_PUBLIC_APP_URL: 'https://test.example.com',
        NEXT_PUBLIC_APP_NAME: 'Test App',
        NEXT_PUBLIC_APP_VERSION: '1.0.0',
        APP_SECRET: 'test-secret-key-minimum-32-characters-long',
        DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
        DATABASE_POOL_MIN: 2,
        DATABASE_POOL_MAX: 10,
        REDIS_URL: 'redis://localhost:6379',
        REDIS_TLS_ENABLED: false,
        DO_SPACES_KEY: 'test-key',
        DO_SPACES_SECRET: 'test-secret',
        DO_SPACES_ENDPOINT: 'https://test.digitaloceanspaces.com',
        DO_SPACES_REGION: 'sgp1',
        DO_SPACES_BUCKET: 'test-bucket',
        NEXT_PUBLIC_CDN_URL: 'https://cdn.test.com',
        SENDGRID_API_KEY: 'test-sendgrid-key',
        EMAIL_FROM: 'test@example.com',
        EMAIL_REPLY_TO: 'reply@example.com',
        ZENZIVA_API_KEY: 'test-zenziva-key',
        ZENZIVA_API_URL: 'https://api.zenziva.net',
        SMS_SENDER_ID: 'TEST',
        // Payment keys are undefined
        MIDTRANS_SERVER_KEY: undefined,
        MIDTRANS_CLIENT_KEY: undefined,
        MIDTRANS_MERCHANT_ID: undefined,
        MIDTRANS_ENVIRONMENT: undefined,
        MIDTRANS_NOTIFICATION_URL: undefined,
        NEXT_PUBLIC_MIDTRANS_CLIENT_KEY: undefined,
        NEXT_PUBLIC_MIDTRANS_SNAP_URL: undefined,
        // Other required keys...
        MEILISEARCH_HOST: 'http://localhost:7700',
        MEILISEARCH_API_KEY: 'test-meili-key',
        NEXT_PUBLIC_MEILISEARCH_HOST: 'http://localhost:7700',
        NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY: 'test-search-key',
        SENTRY_DSN: 'https://test@sentry.io/123',
        NEXT_PUBLIC_SENTRY_DSN: 'https://test@sentry.io/123',
        SENTRY_ORG: 'test-org',
        SENTRY_PROJECT: 'test-project',
        SENTRY_AUTH_TOKEN: 'test-token',
        SENTRY_ENVIRONMENT: 'test',
        DO_MONITORING_TOKEN: 'test-monitoring-token',
        DO_METRICS_ENDPOINT: 'https://metrics.do.com',
        DO_APP_PLATFORM_ACCESS_TOKEN: 'test-token',
        DO_APP_ID: 'test-app',
        DO_APP_REGION: 'sgp1',
        NEXTAUTH_URL: 'https://test.example.com',
        NEXTAUTH_SECRET: 'test-nextauth-secret-minimum-32-chars',
        JWT_SECRET: 'test-jwt-secret-minimum-32-characters',
        GOOGLE_CLIENT_ID: 'test-google-client',
        GOOGLE_CLIENT_SECRET: 'test-google-secret',
        RATE_LIMIT_WINDOW_MS: 900000,
        RATE_LIMIT_MAX_REQUESTS: 100,
        SESSION_COOKIE_NAME: 'test-session',
        SESSION_TIMEOUT_MINUTES: 30,
        CACHE_TTL_SECONDS: 300,
        CACHE_MAX_ITEMS: 1000,
        LOG_LEVEL: 'debug',
        LOG_FORMAT: 'json',
        GOOGLE_ANALYTICS_ID: 'GA-12345',
        FACEBOOK_PIXEL_ID: 'FB-12345',
        CHATWOOT_API_URL: 'https://app.chatwoot.com',
        CHATWOOT_API_KEY: 'test-chatwoot-key',
        NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN: 'test-website-token',
        NEXT_PUBLIC_CHATWOOT_BASE_URL: 'https://app.chatwoot.com',
        GRAPHQL_ENDPOINT: 'https://api.test.com/graphql',
        NEXT_PUBLIC_GRAPHQL_ENDPOINT: 'https://api.test.com/graphql',
        GRAPHQL_ADMIN_SECRET: 'test-admin-secret',
        CORS_ALLOWED_ORIGINS: 'https://test.com,https://app.test.com',
      };
      
      // Mock the env module
      jest.doMock('@config/env.config', () => ({
        env: mockEnvWithoutPayment,
        isProduction: false,
        isDevelopment: false,
        isTest: true,
      }));
      
      // Import the class after mocking
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { ConfigurationService: TestConfigService } = require('./configuration-service');
      const testService = new TestConfigService();
      
      const config = testService.getPaymentConfig();
      
      expect(config).toBeUndefined();
    });
  });

  describe('getShippingConfig', () => {
    it('should return shipping configuration when available', () => {
      const config = configService.getShippingConfig();
      
      expect(config).toBeDefined();
      expect(config?.jne).toEqual({
        apiKey: 'test-jne-key',
        apiUrl: 'https://api.jne.co.id',
        accountNumber: '12345',
      });
    });
  });

  describe('getSearchConfig', () => {
    it('should return search configuration', () => {
      const config = configService.getSearchConfig();
      
      expect(config).toEqual({
        host: 'http://localhost:7700',
        apiKey: 'test-meili-key',
        searchKey: 'test-search-key',
      });
    });
  });

  describe('getMonitoringConfig', () => {
    it('should return monitoring configuration', () => {
      const config = configService.getMonitoringConfig();
      
      expect(config).toEqual({
        sentryDsn: 'https://test@sentry.io/123',
        sentryOrg: 'test-org',
        sentryProject: 'test-project',
        sentryAuthToken: 'test-token',
        sentryEnvironment: 'test',
        doMonitoringToken: 'test-monitoring-token',
        doMetricsEndpoint: 'https://metrics.do.com',
      });
    });
  });

  describe('getAuthConfig', () => {
    it('should return auth configuration', () => {
      const config = configService.getAuthConfig();
      
      expect(config).toEqual({
        nextAuthUrl: 'https://test.example.com',
        nextAuthSecret: 'test-nextauth-secret-minimum-32-chars',
        jwtSecret: 'test-jwt-secret-minimum-32-characters',
        sessionCookieName: 'test-session',
        sessionTimeoutMinutes: 30,
      });
    });
  });

  describe('getOAuthProvidersConfig', () => {
    it('should return OAuth providers configuration', () => {
      const config = configService.getOAuthProvidersConfig();
      
      expect(config).toEqual({
        google: {
          clientId: 'test-google-client',
          clientSecret: 'test-google-secret',
        },
      });
    });
  });

  describe('getRateLimitConfig', () => {
    it('should return rate limit configuration', () => {
      const config = configService.getRateLimitConfig();
      
      expect(config).toEqual({
        windowMs: 900000,
        maxRequests: 100,
      });
    });
  });

  describe('getCacheConfig', () => {
    it('should return cache configuration', () => {
      const config = configService.getCacheConfig();
      
      expect(config).toEqual({
        ttlSeconds: 300,
        maxItems: 1000,
      });
    });
  });

  describe('getLoggingConfig', () => {
    it('should return logging configuration', () => {
      const config = configService.getLoggingConfig();
      
      expect(config).toEqual({
        level: 'debug',
        format: 'json',
      });
    });
  });

  describe('getAnalyticsConfig', () => {
    it('should return analytics configuration', () => {
      const config = configService.getAnalyticsConfig();
      
      expect(config).toEqual({
        googleAnalyticsId: 'GA-12345',
        facebookPixelId: 'FB-12345',
      });
    });
  });

  describe('getChatwootConfig', () => {
    it('should return Chatwoot configuration', () => {
      const config = configService.getChatwootConfig();
      
      expect(config).toEqual({
        apiUrl: 'https://app.chatwoot.com',
        apiKey: 'test-chatwoot-key',
        websiteToken: 'test-website-token',
        baseUrl: 'https://app.chatwoot.com',
      });
    });
  });

  describe('getGraphQLConfig', () => {
    it('should return GraphQL configuration', () => {
      const config = configService.getGraphQLConfig();
      
      expect(config).toEqual({
        endpoint: 'https://api.test.com/graphql',
        publicEndpoint: 'https://api.test.com/graphql',
        adminSecret: 'test-admin-secret',
      });
    });
  });

  describe('getAllConfig', () => {
    it('should return all configurations', () => {
      const config = configService.getAllConfig();
      
      expect(config).toBeDefined();
      expect(config.application).toBeDefined();
      expect(config.database).toBeDefined();
      expect(config.redis).toBeDefined();
      expect(config.storage).toBeDefined();
      expect(config.email).toBeDefined();
      expect(config.sms).toBeDefined();
      expect(config.search).toBeDefined();
      expect(config.monitoring).toBeDefined();
      expect(config.auth).toBeDefined();
      expect(config.oauth).toBeDefined();
      expect(config.rateLimit).toBeDefined();
      expect(config.cache).toBeDefined();
      expect(config.logging).toBeDefined();
      expect(config.analytics).toBeDefined();
      expect(config.chatwoot).toBeDefined();
      expect(config.graphql).toBeDefined();
    });
  });

  describe('isProduction', () => {
    it('should return correct production status', () => {
      expect(configService.isProduction()).toBe(false);
    });
  });

  describe('isDevelopment', () => {
    it('should return correct development status', () => {
      expect(configService.isDevelopment()).toBe(false);
    });
  });

  describe('isTest', () => {
    it('should return correct test status', () => {
      expect(configService.isTest()).toBe(true);
    });
  });
});