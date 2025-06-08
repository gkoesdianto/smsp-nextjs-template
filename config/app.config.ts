/**
 * Application configuration
 * Central configuration for the SMS Perkasa B2B E-commerce Platform
 */

import { env } from './env.config';

export const appConfig = {
  // Application metadata
  app: {
    name: env.NEXT_PUBLIC_APP_NAME,
    version: env.NEXT_PUBLIC_APP_VERSION,
    url: env.NEXT_PUBLIC_APP_URL,
    environment: env.NODE_ENV,
  },

  // Database configuration
  database: {
    url: env.DATABASE_URL,
    pool: {
      min: env.DATABASE_POOL_MIN,
      max: env.DATABASE_POOL_MAX,
    },
  },

  // Redis configuration
  redis: {
    url: env.REDIS_URL,
    tls: env.REDIS_TLS_ENABLED,
  },

  // DigitalOcean Spaces configuration
  storage: {
    spaces: {
      key: env.DO_SPACES_KEY,
      secret: env.DO_SPACES_SECRET,
      endpoint: env.DO_SPACES_ENDPOINT,
      region: env.DO_SPACES_REGION,
      bucket: env.DO_SPACES_BUCKET,
    },
    cdn: {
      url: env.NEXT_PUBLIC_CDN_URL,
    },
  },

  // Authentication configuration
  auth: {
    nextAuthUrl: env.NEXTAUTH_URL,
    providers: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    },
    session: {
      cookieName: env.SESSION_COOKIE_NAME,
      timeoutMinutes: env.SESSION_TIMEOUT_MINUTES,
    },
  },

  // Payment configuration (Midtrans) - Phase 2
  payment: {
    midtrans: {
      serverKey: env.MIDTRANS_SERVER_KEY || '',
      clientKey: env.MIDTRANS_CLIENT_KEY || '',
      merchantId: env.MIDTRANS_MERCHANT_ID || '',
      environment: env.MIDTRANS_ENVIRONMENT || 'sandbox',
      notificationUrl: env.MIDTRANS_NOTIFICATION_URL || '',
      snapUrl: env.NEXT_PUBLIC_MIDTRANS_SNAP_URL || '',
    },
  },

  // Shipping providers configuration - Phase 2
  shipping: {
    jne: {
      apiKey: env.JNE_API_KEY || '',
      apiUrl: env.JNE_API_URL || '',
      accountNumber: env.JNE_ACCOUNT_NUMBER || '',
    },
    tiki: {
      apiKey: env.TIKI_API_KEY || '',
      apiUrl: env.TIKI_API_URL || '',
      agentKey: env.TIKI_AGENT_KEY || '',
    },
    anteraja: {
      apiKey: env.ANTERAJA_API_KEY || '',
      apiUrl: env.ANTERAJA_API_URL || '',
      secretKey: env.ANTERAJA_SECRET_KEY || '',
    },
  },

  // Tax integration (e-Faktur) - Phase 3
  tax: {
    efaktur: {
      apiUrl: env.EFAKTUR_API_URL || '',
      kodeAktivasi: env.EFAKTUR_KODE_AKTIVASI || '',
      password: env.EFAKTUR_PASSWORD || '',
      npwp: env.EFAKTUR_NPWP || '',
      certificatePath: env.EFAKTUR_CERTIFICATE_PATH || '',
      certificatePassword: env.EFAKTUR_CERTIFICATE_PASSWORD || '',
    },
  },

  // Communication services
  communication: {
    email: {
      sendgridApiKey: env.SENDGRID_API_KEY,
      from: env.EMAIL_FROM,
      replyTo: env.EMAIL_REPLY_TO,
    },
    sms: {
      zenzivaApiKey: env.ZENZIVA_API_KEY,
      zenzivaApiUrl: env.ZENZIVA_API_URL,
      senderId: env.SMS_SENDER_ID,
    },
    whatsapp: {
      apiUrl: env.WHATSAPP_API_URL || '',
      accessToken: env.WHATSAPP_ACCESS_TOKEN || '',
      phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || '',
    },
  },

  // Monitoring configuration
  monitoring: {
    sentry: {
      dsn: env.SENTRY_DSN,
      publicDsn: env.NEXT_PUBLIC_SENTRY_DSN,
      org: env.SENTRY_ORG,
      project: env.SENTRY_PROJECT,
      authToken: env.SENTRY_AUTH_TOKEN,
      environment: env.SENTRY_ENVIRONMENT,
    },
    digitalOcean: {
      token: env.DO_MONITORING_TOKEN,
      metricsEndpoint: env.DO_METRICS_ENDPOINT,
    },
  },

  // Feature flags configuration - Phase 4
  featureFlags: {
    unleash: {
      apiUrl: env.UNLEASH_API_URL || '',
      apiToken: env.UNLEASH_API_TOKEN || '',
      appName: env.UNLEASH_APP_NAME || '',
      environment: env.UNLEASH_ENVIRONMENT || '',
    },
  },

  // GraphQL configuration
  graphql: {
    endpoint: env.GRAPHQL_ENDPOINT,
    publicEndpoint: env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
    adminSecret: env.GRAPHQL_ADMIN_SECRET,
  },

  // Chat support configuration
  chat: {
    chatwoot: {
      apiUrl: env.CHATWOOT_API_URL,
      apiKey: env.CHATWOOT_API_KEY,
      websiteToken: env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN,
      baseUrl: env.NEXT_PUBLIC_CHATWOOT_BASE_URL,
    },
  },

  // Rate limiting configuration
  rateLimit: {
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    maxRequests: env.RATE_LIMIT_MAX_REQUESTS,
  },

  // CORS configuration
  cors: {
    allowedOrigins: env.CORS_ALLOWED_ORIGINS.split(','),
  },

  // Logging configuration
  logging: {
    level: env.LOG_LEVEL,
    format: env.LOG_FORMAT,
  },

  // Cache configuration
  cache: {
    ttlSeconds: env.CACHE_TTL_SECONDS,
    maxItems: env.CACHE_MAX_ITEMS,
  },

  // Search configuration (MeiliSearch)
  search: {
    meilisearch: {
      host: env.MEILISEARCH_HOST,
      apiKey: env.MEILISEARCH_API_KEY,
      publicHost: env.NEXT_PUBLIC_MEILISEARCH_HOST,
      searchKey: env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY,
    },
  },

  // Analytics configuration
  analytics: {
    googleAnalyticsId: env.GOOGLE_ANALYTICS_ID,
    facebookPixelId: env.FACEBOOK_PIXEL_ID,
  },

  // Indonesian business validation APIs - Phase 3
  validation: {
    dukcapil: {
      apiUrl: env.DUKCAPIL_API_URL || '',
      apiKey: env.DUKCAPIL_API_KEY || '',
    },
    oss: {
      apiUrl: env.OSS_API_URL || '',
      apiKey: env.OSS_API_KEY || '',
    },
  },
} as const;

// Type for the app configuration
export type AppConfig = typeof appConfig;