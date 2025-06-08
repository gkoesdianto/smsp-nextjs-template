/**
 * Configuration interfaces for infrastructure services
 * These interfaces provide type-safe access to configuration values
 * and decouple infrastructure components from the configuration structure
 */

export interface IDatabaseConfig {
  url: string;
  poolMin: number;
  poolMax: number;
  ssl?: boolean;
}

export interface IRedisConfig {
  url: string;
  tlsEnabled: boolean;
  maxRetries?: number;
  retryDelay?: number;
}

export interface IStorageConfig {
  accessKey: string;
  secretKey: string;
  endpoint: string;
  region: string;
  bucket: string;
  cdnUrl: string;
}

export interface IEmailConfig {
  apiKey: string;
  fromEmail: string;
  replyToEmail: string;
  sandboxMode?: boolean;
}

export interface ISmsConfig {
  apiKey: string;
  apiUrl: string;
  senderId: string;
}

export interface IPaymentConfig {
  serverKey: string;
  clientKey: string;
  merchantId: string;
  environment: 'sandbox' | 'production';
  notificationUrl: string;
  snapUrl: string;
}

export interface IShippingProviderConfig {
  apiKey: string;
  apiUrl: string;
  accountNumber?: string;
  agentKey?: string;
  secretKey?: string;
}

export interface IShippingConfig {
  jne?: IShippingProviderConfig;
  tiki?: IShippingProviderConfig;
  anteraja?: IShippingProviderConfig;
}

export interface ISearchConfig {
  host: string;
  apiKey: string;
  searchKey: string;
}

export interface IMonitoringConfig {
  sentryDsn: string;
  sentryOrg: string;
  sentryProject: string;
  sentryAuthToken: string;
  sentryEnvironment: string;
  doMonitoringToken: string;
  doMetricsEndpoint: string;
}

export interface IAuthConfig {
  nextAuthUrl: string;
  nextAuthSecret: string;
  jwtSecret: string;
  sessionCookieName: string;
  sessionTimeoutMinutes: number;
}

export interface IOAuthProvidersConfig {
  google: {
    clientId: string;
    clientSecret: string;
  };
}

export interface IRateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface ICacheConfig {
  ttlSeconds: number;
  maxItems: number;
}

export interface ILoggingConfig {
  level: 'error' | 'warn' | 'info' | 'debug';
  format: 'json' | 'pretty';
}

export interface IAnalyticsConfig {
  googleAnalyticsId: string;
  facebookPixelId: string;
}

export interface IChatwootConfig {
  apiUrl: string;
  apiKey: string;
  websiteToken: string;
  baseUrl: string;
}

export interface IFeatureFlagsConfig {
  unleashApiUrl?: string;
  unleashApiToken?: string;
  unleashAppName?: string;
  unleashEnvironment?: string;
}

export interface IGraphQLConfig {
  endpoint: string;
  publicEndpoint: string;
  adminSecret: string;
}

export interface IApplicationConfig {
  nodeEnv: 'development' | 'test' | 'production';
  appUrl: string;
  appName: string;
  appVersion: string;
  appSecret: string;
  corsAllowedOrigins: string[];
}

/**
 * Main configuration interface that combines all sub-configurations
 */
export interface IConfiguration {
  application: IApplicationConfig;
  database: IDatabaseConfig;
  redis: IRedisConfig;
  storage: IStorageConfig;
  email: IEmailConfig;
  sms: ISmsConfig;
  payment?: IPaymentConfig;
  shipping?: IShippingConfig;
  search: ISearchConfig;
  monitoring: IMonitoringConfig;
  auth: IAuthConfig;
  oauth: IOAuthProvidersConfig;
  rateLimit: IRateLimitConfig;
  cache: ICacheConfig;
  logging: ILoggingConfig;
  analytics: IAnalyticsConfig;
  chatwoot: IChatwootConfig;
  featureFlags?: IFeatureFlagsConfig;
  graphql: IGraphQLConfig;
}