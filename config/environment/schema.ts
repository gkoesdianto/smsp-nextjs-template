/**
 * Environment variable validation using Zod
 * MVP-focused with optional fields for future phases
 */

import { z } from 'zod';

/**
 * Define the schema for environment variables
 * Required fields are for MVP, optional fields are for future phases
 */
const envSchema = z.object({
  // Application (Required for MVP)
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  NEXT_PUBLIC_APP_NAME: z.string().default('SMS Perkasa'),
  NEXT_PUBLIC_APP_VERSION: z.string().default('1.0.0'),
  APP_SECRET: z.string().min(32),

  // API Configuration (Required for MVP)
  NEXT_PUBLIC_API_URL: z.string().url().optional().default('http://localhost:3000/api'),
  
  // Database (Required for MVP)
  DATABASE_URL: z.string().url(),
  DATABASE_POOL_MIN: z.coerce.number().min(1).default(2),
  DATABASE_POOL_MAX: z.coerce.number().min(1).default(10),

  // Feature Flags - All optional, can override defaults
  NEXT_PUBLIC_FF_COMMERCE_PRODUCT_CATALOG: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_COMMERCE_PRODUCT_DETAILS: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_COMMERCE_PRODUCT_PRICING: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_COMMERCE_SKU_DISPLAY: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_COMMERCE_PRODUCT_CATEGORIES: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_COMMERCE_BASIC_SEARCH: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_CONTENT_BLOG: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_CONTENT_ABOUT_US: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_CONTENT_CONTACT_US: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_SUPPORT_FAQ: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_SEO_META_TAGS: z.coerce.boolean().optional(),
  NEXT_PUBLIC_FF_ANALYTICS_BASIC: z.coerce.boolean().optional(),

  // Redis (Optional for MVP, but recommended)
  REDIS_URL: z.string().url().optional(),
  REDIS_TLS_ENABLED: z.coerce.boolean().default(false),

  // CDN/Storage (Optional for MVP)
  DO_SPACES_KEY: z.string().min(1).optional(),
  DO_SPACES_SECRET: z.string().min(1).optional(),
  DO_SPACES_ENDPOINT: z.string().min(1).optional(),
  DO_SPACES_REGION: z.string().min(1).optional(),
  DO_SPACES_BUCKET: z.string().min(1).optional(),
  NEXT_PUBLIC_CDN_URL: z.string().url().optional(),

  // Session Configuration (Required for MVP)
  SESSION_COOKIE_NAME: z.string().min(1).default('smsp-session'),
  SESSION_TIMEOUT_MINUTES: z.coerce.number().min(1).default(30),

  // Email Service (Required for contact forms)
  SENDGRID_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().email(),
  EMAIL_REPLY_TO: z.string().email(),

  // Analytics (Recommended for MVP)
  GOOGLE_ANALYTICS_ID: z.string().min(1).optional(),
  FACEBOOK_PIXEL_ID: z.string().min(1).optional(),

  // SEO (Optional but recommended)
  NEXT_PUBLIC_SITEMAP_URL: z.string().url().optional(),

  // Rate Limiting (Optional for MVP)
  RATE_LIMIT_WINDOW_MS: z.coerce.number().min(1).default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().min(1).default(100),

  // CORS (Required)
  CORS_ALLOWED_ORIGINS: z.string().min(1).default('http://localhost:3000'),

  // Logging (Required)
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  LOG_FORMAT: z.enum(['json', 'pretty']).default('json'),

  // Cache (Optional)
  CACHE_TTL_SECONDS: z.coerce.number().min(1).default(300),
  CACHE_MAX_ITEMS: z.coerce.number().min(1).default(1000),

  // === FUTURE PHASE FEATURES (All Optional) ===
  
  // Authentication (Phase 2)
  NEXTAUTH_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(32).optional(),
  JWT_SECRET: z.string().min(32).optional(),

  // OAuth Providers (Phase 2)
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),

  // GraphQL (Optional)
  GRAPHQL_ENDPOINT: z.string().url().optional(),
  NEXT_PUBLIC_GRAPHQL_ENDPOINT: z.string().url().optional(),
  GRAPHQL_ADMIN_SECRET: z.string().min(1).optional(),

  // Search Engine (Phase 2)
  MEILISEARCH_HOST: z.string().url().optional(),
  MEILISEARCH_API_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_MEILISEARCH_HOST: z.string().url().optional(),
  NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY: z.string().min(1).optional(),

  // Monitoring (Production)
  SENTRY_DSN: z.string().url().optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
  SENTRY_ORG: z.string().min(1).optional(),
  SENTRY_PROJECT: z.string().min(1).optional(),
  SENTRY_AUTH_TOKEN: z.string().min(1).optional(),
  SENTRY_ENVIRONMENT: z.string().min(1).optional(),

  // DigitalOcean Deployment (Production)
  DO_APP_PLATFORM_ACCESS_TOKEN: z.string().min(1).optional(),
  DO_APP_ID: z.string().min(1).optional(),
  DO_APP_REGION: z.string().min(1).optional(),
  DO_MONITORING_TOKEN: z.string().min(1).optional(),
  DO_METRICS_ENDPOINT: z.string().url().optional(),

  // Payment Gateway (Phase 2)
  MIDTRANS_SERVER_KEY: z.string().min(1).optional(),
  MIDTRANS_CLIENT_KEY: z.string().min(1).optional(),
  MIDTRANS_MERCHANT_ID: z.string().min(1).optional(),
  MIDTRANS_ENVIRONMENT: z.enum(['sandbox', 'production']).default('sandbox'),
  MIDTRANS_NOTIFICATION_URL: z.string().url().optional(),
  NEXT_PUBLIC_MIDTRANS_CLIENT_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_MIDTRANS_SNAP_URL: z.string().url().optional(),

  // Shipping Providers (Phase 3)
  JNE_API_KEY: z.string().min(1).optional(),
  JNE_API_URL: z.string().url().optional(),
  JNE_ACCOUNT_NUMBER: z.string().min(1).optional(),
  TIKI_API_KEY: z.string().min(1).optional(),
  TIKI_API_URL: z.string().url().optional(),
  TIKI_AGENT_KEY: z.string().min(1).optional(),
  ANTERAJA_API_KEY: z.string().min(1).optional(),
  ANTERAJA_API_URL: z.string().url().optional(),
  ANTERAJA_SECRET_KEY: z.string().min(1).optional(),

  // Indonesian Tax Integration (Phase 4)
  EFAKTUR_API_URL: z.string().url().optional(),
  EFAKTUR_KODE_AKTIVASI: z.string().min(1).optional(),
  EFAKTUR_PASSWORD: z.string().min(1).optional(),
  EFAKTUR_NPWP: z.string().regex(/^\d{15}$/).optional(),
  EFAKTUR_CERTIFICATE_PATH: z.string().min(1).optional(),
  EFAKTUR_CERTIFICATE_PASSWORD: z.string().min(1).optional(),

  // SMS Service (Phase 3)
  ZENZIVA_API_KEY: z.string().min(1).optional(),
  ZENZIVA_API_URL: z.string().url().optional(),
  SMS_SENDER_ID: z.string().min(1).max(11).optional(),

  // WhatsApp Business API (Phase 3)
  WHATSAPP_API_URL: z.string().url().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().min(1).optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().min(1).optional(),

  // Feature Flags Service (Optional)
  UNLEASH_API_URL: z.string().url().optional(),
  UNLEASH_API_TOKEN: z.string().min(1).optional(),
  UNLEASH_APP_NAME: z.string().min(1).optional(),
  UNLEASH_ENVIRONMENT: z.string().min(1).optional(),

  // Chat Support (Phase 3)
  CHATWOOT_API_URL: z.string().url().optional(),
  CHATWOOT_API_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN: z.string().min(1).optional(),
  NEXT_PUBLIC_CHATWOOT_BASE_URL: z.string().url().optional(),

  // Indonesian Business Validation (Phase 4)
  DUKCAPIL_API_URL: z.string().url().optional(),
  DUKCAPIL_API_KEY: z.string().min(1).optional(),
  OSS_API_URL: z.string().url().optional(),
  OSS_API_KEY: z.string().min(1).optional(),
});

/**
 * Type for the validated environment variables
 */
export type Env = z.infer<typeof envSchema>;

/**
 * Parse and validate environment variables
 */
export function validateEnv(): Env {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingRequired = error.errors
        .filter(e => !e.path.toString().includes('optional'))
        .map(e => e.path.join('.'));
      
      if (missingRequired.length > 0) {
        throw new Error(
          `Missing required environment variables: ${missingRequired.join(', ')}\n` +
          `Please check your .env file and ensure all required MVP variables are set.\n` +
          `See config/environment/.env.example for reference.`
        );
      }
      
      console.warn('Optional environment variables not set:', 
        error.errors.map(e => e.path.join('.')).join(', ')
      );
    }
    throw error;
  }
}

/**
 * Get validated environment variables
 */
export const env = validateEnv();

/**
 * Environment helpers
 */
export const isProduction = env.NODE_ENV === 'production';
export const isDevelopment = env.NODE_ENV === 'development';
export const isTest = env.NODE_ENV === 'test';

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(featureFlag: keyof Env): boolean {
  const envKey = `NEXT_PUBLIC_${featureFlag}` as keyof Env;
  return env[envKey] === true;
}

/**
 * Get public runtime config for client-side
 */
export const publicRuntimeConfig = {
  appName: env.NEXT_PUBLIC_APP_NAME,
  appVersion: env.NEXT_PUBLIC_APP_VERSION,
  appUrl: env.NEXT_PUBLIC_APP_URL,
  apiUrl: env.NEXT_PUBLIC_API_URL,
  cdnUrl: env.NEXT_PUBLIC_CDN_URL,
  
  // Analytics
  googleAnalyticsId: env.GOOGLE_ANALYTICS_ID,
  facebookPixelId: env.FACEBOOK_PIXEL_ID,
  
  // Optional services that might be enabled
  ...(env.NEXT_PUBLIC_GRAPHQL_ENDPOINT && { graphqlEndpoint: env.NEXT_PUBLIC_GRAPHQL_ENDPOINT }),
  ...(env.NEXT_PUBLIC_MEILISEARCH_HOST && { 
    meilisearchHost: env.NEXT_PUBLIC_MEILISEARCH_HOST,
    meilisearchSearchKey: env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY,
  }),
  ...(env.NEXT_PUBLIC_SENTRY_DSN && { sentryDsn: env.NEXT_PUBLIC_SENTRY_DSN }),
};

/**
 * Get server runtime config for server-side only
 */
export const serverRuntimeConfig = {
  appSecret: env.APP_SECRET,
  database: {
    url: env.DATABASE_URL,
    poolMin: env.DATABASE_POOL_MIN,
    poolMax: env.DATABASE_POOL_MAX,
  },
  email: {
    sendgridApiKey: env.SENDGRID_API_KEY,
    from: env.EMAIL_FROM,
    replyTo: env.EMAIL_REPLY_TO,
  },
  ...(env.REDIS_URL && {
    redis: {
      url: env.REDIS_URL,
      tlsEnabled: env.REDIS_TLS_ENABLED,
    },
  }),
};