/**
 * Environment variable validation using Zod
 * Ensures all required environment variables are present and valid
 */

import { z } from 'zod';

/**
 * Define the schema for environment variables
 */
const envSchema = z.object({
  // Application
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  NEXT_PUBLIC_APP_NAME: z.string().default('SMS Perkasa'),
  NEXT_PUBLIC_APP_VERSION: z.string().default('1.0.0'),
  APP_SECRET: z.string().min(32),

  // DigitalOcean Managed Database (PostgreSQL)
  DATABASE_URL: z.string().url(),
  DATABASE_POOL_MIN: z.coerce.number().min(1).default(2),
  DATABASE_POOL_MAX: z.coerce.number().min(1).default(10),

  // DigitalOcean Managed Redis
  REDIS_URL: z.string().url(),
  REDIS_TLS_ENABLED: z.coerce.boolean().default(true),

  // DigitalOcean Spaces
  DO_SPACES_KEY: z.string().min(1),
  DO_SPACES_SECRET: z.string().min(1),
  DO_SPACES_ENDPOINT: z.string().min(1),
  DO_SPACES_REGION: z.string().min(1),
  DO_SPACES_BUCKET: z.string().min(1),
  NEXT_PUBLIC_CDN_URL: z.string().url(),

  // DigitalOcean App Platform
  DO_APP_PLATFORM_ACCESS_TOKEN: z.string().min(1),
  DO_APP_ID: z.string().min(1),
  DO_APP_REGION: z.string().min(1),

  // Authentication
  NEXTAUTH_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  JWT_SECRET: z.string().min(32),

  // OAuth Providers
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),

  // Midtrans Payment Gateway (Phase 2)
  MIDTRANS_SERVER_KEY: z.string().min(1).optional(),
  MIDTRANS_CLIENT_KEY: z.string().min(1).optional(),
  MIDTRANS_MERCHANT_ID: z.string().min(1).optional(),
  MIDTRANS_ENVIRONMENT: z.enum(['sandbox', 'production']).default('sandbox').optional(),
  MIDTRANS_NOTIFICATION_URL: z.string().url().optional(),
  NEXT_PUBLIC_MIDTRANS_CLIENT_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_MIDTRANS_SNAP_URL: z.string().url().optional(),

  // Shipping Providers (Phase 2)
  JNE_API_KEY: z.string().min(1).optional(),
  JNE_API_URL: z.string().url().optional(),
  JNE_ACCOUNT_NUMBER: z.string().min(1).optional(),
  TIKI_API_KEY: z.string().min(1).optional(),
  TIKI_API_URL: z.string().url().optional(),
  TIKI_AGENT_KEY: z.string().min(1).optional(),
  ANTERAJA_API_KEY: z.string().min(1).optional(),
  ANTERAJA_API_URL: z.string().url().optional(),
  ANTERAJA_SECRET_KEY: z.string().min(1).optional(),

  // Indonesian Tax Integration (Phase 3)
  EFAKTUR_API_URL: z.string().url().optional(),
  EFAKTUR_KODE_AKTIVASI: z.string().min(1).optional(),
  EFAKTUR_PASSWORD: z.string().min(1).optional(),
  EFAKTUR_NPWP: z.string().regex(/^\d{15}$/).optional(),
  EFAKTUR_CERTIFICATE_PATH: z.string().min(1).optional(),
  EFAKTUR_CERTIFICATE_PASSWORD: z.string().min(1).optional(),

  // Email Service
  SENDGRID_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().email(),
  EMAIL_REPLY_TO: z.string().email(),

  // SMS Service
  ZENZIVA_API_KEY: z.string().min(1),
  ZENZIVA_API_URL: z.string().url(),
  SMS_SENDER_ID: z.string().min(1).max(11),

  // WhatsApp Business API (Phase 3)
  WHATSAPP_API_URL: z.string().url().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().min(1).optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().min(1).optional(),

  // Monitoring (Sentry)
  SENTRY_DSN: z.string().url(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url(),
  SENTRY_ORG: z.string().min(1),
  SENTRY_PROJECT: z.string().min(1),
  SENTRY_AUTH_TOKEN: z.string().min(1),
  SENTRY_ENVIRONMENT: z.string().min(1),

  // DigitalOcean Monitoring
  DO_MONITORING_TOKEN: z.string().min(1),
  DO_METRICS_ENDPOINT: z.string().url(),

  // Feature Flags (Phase 4)
  UNLEASH_API_URL: z.string().url().optional(),
  UNLEASH_API_TOKEN: z.string().min(1).optional(),
  UNLEASH_APP_NAME: z.string().min(1).optional(),
  UNLEASH_ENVIRONMENT: z.string().min(1).optional(),

  // GraphQL
  GRAPHQL_ENDPOINT: z.string().url(),
  NEXT_PUBLIC_GRAPHQL_ENDPOINT: z.string().url(),
  GRAPHQL_ADMIN_SECRET: z.string().min(1),

  // Chatwoot
  CHATWOOT_API_URL: z.string().url(),
  CHATWOOT_API_KEY: z.string().min(1),
  NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN: z.string().min(1),
  NEXT_PUBLIC_CHATWOOT_BASE_URL: z.string().url(),

  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: z.coerce.number().min(1).default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().min(1).default(100),

  // Session Configuration
  SESSION_COOKIE_NAME: z.string().min(1).default('smsp-session'),
  SESSION_TIMEOUT_MINUTES: z.coerce.number().min(1).default(30),

  // CORS
  CORS_ALLOWED_ORIGINS: z.string().min(1),

  // Logging
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('debug'),
  LOG_FORMAT: z.enum(['json', 'pretty']).default('json'),

  // Cache
  CACHE_TTL_SECONDS: z.coerce.number().min(1).default(300),
  CACHE_MAX_ITEMS: z.coerce.number().min(1).default(1000),

  // Search (MeiliSearch)
  MEILISEARCH_HOST: z.string().url(),
  MEILISEARCH_API_KEY: z.string().min(1),
  NEXT_PUBLIC_MEILISEARCH_HOST: z.string().url(),
  NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY: z.string().min(1),

  // Analytics
  GOOGLE_ANALYTICS_ID: z.string().min(1),
  FACEBOOK_PIXEL_ID: z.string().min(1),

  // Indonesian Business Validation (Phase 3)
  DUKCAPIL_API_URL: z.string().url().optional(),
  DUKCAPIL_API_KEY: z.string().min(1).optional(),
  OSS_API_URL: z.string().url().optional(),
  OSS_API_KEY: z.string().min(1).optional(),
});

/**
 * Parse and validate environment variables
 */
function validateEnv() {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors.map(e => e.path.join('.')).join(', ');
      throw new Error(
        `Invalid environment variables: ${missingVars}\n` +
        `Please check your .env file and ensure all required variables are set.\n` +
        `Error details: ${JSON.stringify(error.errors, null, 2)}`
      );
    }
    throw error;
  }
}

/**
 * Validated environment variables
 * This will throw an error if any required variables are missing
 */
export const env = validateEnv();

/**
 * Type for the validated environment variables
 */
export type Env = z.infer<typeof envSchema>;

/**
 * Helper to check if we're in production
 */
export const isProduction = env.NODE_ENV === 'production';

/**
 * Helper to check if we're in development
 */
export const isDevelopment = env.NODE_ENV === 'development';

/**
 * Helper to check if we're in test
 */
export const isTest = env.NODE_ENV === 'test';

/**
 * Get public runtime config
 * These values are exposed to the client
 */
export const publicRuntimeConfig = {
  appName: env.NEXT_PUBLIC_APP_NAME,
  appVersion: env.NEXT_PUBLIC_APP_VERSION,
  appUrl: env.NEXT_PUBLIC_APP_URL,
  cdnUrl: env.NEXT_PUBLIC_CDN_URL,
  graphqlEndpoint: env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
  midtransClientKey: env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
  midtransSnapUrl: env.NEXT_PUBLIC_MIDTRANS_SNAP_URL,
  chatwootWebsiteToken: env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN,
  chatwootBaseUrl: env.NEXT_PUBLIC_CHATWOOT_BASE_URL,
  meilisearchHost: env.NEXT_PUBLIC_MEILISEARCH_HOST,
  meilisearchSearchKey: env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY,
  sentryDsn: env.NEXT_PUBLIC_SENTRY_DSN,
};

/**
 * Get server runtime config
 * These values are only available on the server
 */
export const serverRuntimeConfig = {
  appSecret: env.APP_SECRET,
  database: {
    url: env.DATABASE_URL,
    poolMin: env.DATABASE_POOL_MIN,
    poolMax: env.DATABASE_POOL_MAX,
  },
  redis: {
    url: env.REDIS_URL,
    tlsEnabled: env.REDIS_TLS_ENABLED,
  },
  // Add other server-only configs as needed
};