import { env, isProduction, isDevelopment, isTest } from '@config/env.config';
import {
  IApplicationConfig,
  IAuthConfig,
  ICacheConfig,
  IChatwootConfig,
  IConfiguration,
  IDatabaseConfig,
  IEmailConfig,
  IFeatureFlagsConfig,
  IGraphQLConfig,
  ILoggingConfig,
  IMonitoringConfig,
  IOAuthProvidersConfig,
  IPaymentConfig,
  IRateLimitConfig,
  IRedisConfig,
  ISearchConfig,
  IShippingConfig,
  ISmsConfig,
  IStorageConfig,
  IAnalyticsConfig,
} from './interfaces';

/**
 * Configuration Service
 * 
 * Provides a centralized, type-safe way to access configuration values
 * throughout the infrastructure layer. This service decouples infrastructure
 * components from the specific configuration structure and provides a clean
 * interface for configuration access.
 * 
 * Benefits:
 * - Type-safe configuration access
 * - Easy to mock in tests
 * - Single source of truth for configuration mapping
 * - Decouples infrastructure from env structure
 * - Provides domain-specific configuration methods
 */
export class ConfigurationService {
  /**
   * Get application-level configuration
   */
  getApplicationConfig(): IApplicationConfig {
    return {
      nodeEnv: env.NODE_ENV,
      appUrl: env.NEXT_PUBLIC_APP_URL,
      appName: env.NEXT_PUBLIC_APP_NAME,
      appVersion: env.NEXT_PUBLIC_APP_VERSION,
      appSecret: env.APP_SECRET,
      corsAllowedOrigins: env.CORS_ALLOWED_ORIGINS.split(',').map(origin => origin.trim()),
    };
  }

  /**
   * Get database configuration
   */
  getDatabaseConfig(): IDatabaseConfig {
    return {
      url: env.DATABASE_URL,
      poolMin: env.DATABASE_POOL_MIN,
      poolMax: env.DATABASE_POOL_MAX,
      ssl: this.isProduction() ? true : undefined,
    };
  }

  /**
   * Get Redis configuration
   */
  getRedisConfig(): IRedisConfig {
    return {
      url: env.REDIS_URL,
      tlsEnabled: env.REDIS_TLS_ENABLED,
    };
  }

  /**
   * Get storage configuration (DigitalOcean Spaces)
   */
  getStorageConfig(): IStorageConfig {
    return {
      accessKey: env.DO_SPACES_KEY,
      secretKey: env.DO_SPACES_SECRET,
      endpoint: env.DO_SPACES_ENDPOINT,
      region: env.DO_SPACES_REGION,
      bucket: env.DO_SPACES_BUCKET,
      cdnUrl: env.NEXT_PUBLIC_CDN_URL,
    };
  }

  /**
   * Get email service configuration
   */
  getEmailConfig(): IEmailConfig {
    return {
      apiKey: env.SENDGRID_API_KEY,
      fromEmail: env.EMAIL_FROM,
      replyToEmail: env.EMAIL_REPLY_TO,
    };
  }

  /**
   * Get SMS service configuration
   */
  getSmsConfig(): ISmsConfig {
    return {
      apiKey: env.ZENZIVA_API_KEY,
      apiUrl: env.ZENZIVA_API_URL,
      senderId: env.SMS_SENDER_ID,
    };
  }

  /**
   * Get payment gateway configuration (Midtrans)
   */
  getPaymentConfig(): IPaymentConfig | undefined {
    if (!env.MIDTRANS_SERVER_KEY) {
      return undefined;
    }

    return {
      serverKey: env.MIDTRANS_SERVER_KEY,
      clientKey: env.MIDTRANS_CLIENT_KEY!,
      merchantId: env.MIDTRANS_MERCHANT_ID!,
      environment: env.MIDTRANS_ENVIRONMENT!,
      notificationUrl: env.MIDTRANS_NOTIFICATION_URL!,
      snapUrl: env.NEXT_PUBLIC_MIDTRANS_SNAP_URL!,
    };
  }

  /**
   * Get shipping providers configuration
   */
  getShippingConfig(): IShippingConfig | undefined {
    const config: IShippingConfig = {};

    if (env.JNE_API_KEY) {
      config.jne = {
        apiKey: env.JNE_API_KEY,
        apiUrl: env.JNE_API_URL!,
        accountNumber: env.JNE_ACCOUNT_NUMBER,
      };
    }

    if (env.TIKI_API_KEY) {
      config.tiki = {
        apiKey: env.TIKI_API_KEY,
        apiUrl: env.TIKI_API_URL!,
        agentKey: env.TIKI_AGENT_KEY,
      };
    }

    if (env.ANTERAJA_API_KEY) {
      config.anteraja = {
        apiKey: env.ANTERAJA_API_KEY,
        apiUrl: env.ANTERAJA_API_URL!,
        secretKey: env.ANTERAJA_SECRET_KEY,
      };
    }

    return Object.keys(config).length > 0 ? config : undefined;
  }

  /**
   * Get search service configuration (MeiliSearch)
   */
  getSearchConfig(): ISearchConfig {
    return {
      host: env.MEILISEARCH_HOST,
      apiKey: env.MEILISEARCH_API_KEY,
      searchKey: env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY,
    };
  }

  /**
   * Get monitoring configuration
   */
  getMonitoringConfig(): IMonitoringConfig {
    return {
      sentryDsn: env.SENTRY_DSN,
      sentryOrg: env.SENTRY_ORG,
      sentryProject: env.SENTRY_PROJECT,
      sentryAuthToken: env.SENTRY_AUTH_TOKEN,
      sentryEnvironment: env.SENTRY_ENVIRONMENT,
      doMonitoringToken: env.DO_MONITORING_TOKEN,
      doMetricsEndpoint: env.DO_METRICS_ENDPOINT,
    };
  }

  /**
   * Get authentication configuration
   */
  getAuthConfig(): IAuthConfig {
    return {
      nextAuthUrl: env.NEXTAUTH_URL,
      nextAuthSecret: env.NEXTAUTH_SECRET,
      jwtSecret: env.JWT_SECRET,
      sessionCookieName: env.SESSION_COOKIE_NAME,
      sessionTimeoutMinutes: env.SESSION_TIMEOUT_MINUTES,
    };
  }

  /**
   * Get OAuth providers configuration
   */
  getOAuthProvidersConfig(): IOAuthProvidersConfig {
    return {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    };
  }

  /**
   * Get rate limiting configuration
   */
  getRateLimitConfig(): IRateLimitConfig {
    return {
      windowMs: env.RATE_LIMIT_WINDOW_MS,
      maxRequests: env.RATE_LIMIT_MAX_REQUESTS,
    };
  }

  /**
   * Get cache configuration
   */
  getCacheConfig(): ICacheConfig {
    return {
      ttlSeconds: env.CACHE_TTL_SECONDS,
      maxItems: env.CACHE_MAX_ITEMS,
    };
  }

  /**
   * Get logging configuration
   */
  getLoggingConfig(): ILoggingConfig {
    return {
      level: env.LOG_LEVEL,
      format: env.LOG_FORMAT,
    };
  }

  /**
   * Get analytics configuration
   */
  getAnalyticsConfig(): IAnalyticsConfig {
    return {
      googleAnalyticsId: env.GOOGLE_ANALYTICS_ID,
      facebookPixelId: env.FACEBOOK_PIXEL_ID,
    };
  }

  /**
   * Get Chatwoot configuration
   */
  getChatwootConfig(): IChatwootConfig {
    return {
      apiUrl: env.CHATWOOT_API_URL,
      apiKey: env.CHATWOOT_API_KEY,
      websiteToken: env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN,
      baseUrl: env.NEXT_PUBLIC_CHATWOOT_BASE_URL,
    };
  }

  /**
   * Get feature flags configuration
   */
  getFeatureFlagsConfig(): IFeatureFlagsConfig | undefined {
    if (!env.UNLEASH_API_URL) {
      return undefined;
    }

    return {
      unleashApiUrl: env.UNLEASH_API_URL,
      unleashApiToken: env.UNLEASH_API_TOKEN,
      unleashAppName: env.UNLEASH_APP_NAME,
      unleashEnvironment: env.UNLEASH_ENVIRONMENT,
    };
  }

  /**
   * Get GraphQL configuration
   */
  getGraphQLConfig(): IGraphQLConfig {
    return {
      endpoint: env.GRAPHQL_ENDPOINT,
      publicEndpoint: env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
      adminSecret: env.GRAPHQL_ADMIN_SECRET,
    };
  }

  /**
   * Get all configuration as a single object
   */
  getAllConfig(): IConfiguration {
    return {
      application: this.getApplicationConfig(),
      database: this.getDatabaseConfig(),
      redis: this.getRedisConfig(),
      storage: this.getStorageConfig(),
      email: this.getEmailConfig(),
      sms: this.getSmsConfig(),
      payment: this.getPaymentConfig(),
      shipping: this.getShippingConfig(),
      search: this.getSearchConfig(),
      monitoring: this.getMonitoringConfig(),
      auth: this.getAuthConfig(),
      oauth: this.getOAuthProvidersConfig(),
      rateLimit: this.getRateLimitConfig(),
      cache: this.getCacheConfig(),
      logging: this.getLoggingConfig(),
      analytics: this.getAnalyticsConfig(),
      chatwoot: this.getChatwootConfig(),
      featureFlags: this.getFeatureFlagsConfig(),
      graphql: this.getGraphQLConfig(),
    };
  }

  /**
   * Environment helpers
   */
  isProduction(): boolean {
    return isProduction;
  }

  isDevelopment(): boolean {
    return isDevelopment;
  }

  isTest(): boolean {
    return isTest;
  }
}

/**
 * Singleton instance of ConfigurationService
 * This ensures we have a single source of truth for configuration
 */
export const configurationService = new ConfigurationService();