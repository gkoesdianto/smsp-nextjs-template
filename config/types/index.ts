/**
 * Shared type definitions for configuration
 * Central location for all configuration-related types
 */

// Environment types
export type Environment = 'development' | 'test' | 'production';

// Locale types
export type SupportedLocale = 'id-ID' | 'en-US';

// Currency types
export type Currency = 'IDR' | 'USD';

// Country codes
export type CountryCode = 'ID' | 'US';

// API version types
export type ApiVersion = 'v1' | 'v2';

// Log levels
export type LogLevel = 'error' | 'warn' | 'info' | 'debug';

// Log formats
export type LogFormat = 'json' | 'pretty';

// Payment environments
export type PaymentEnvironment = 'sandbox' | 'production';

// Feature flag phase
export type FeaturePhase = 'mvp' | 'phase2' | 'phase3' | 'phase4';

// Generic feature flag interface
export interface FeatureFlag {
  enabled: boolean;
  phase: FeaturePhase;
  description?: string;
}

// Configuration metadata
export interface ConfigMetadata {
  version: string;
  lastUpdated: string;
  environment: Environment;
}

// API configuration interface
export interface ApiConfig {
  version: ApiVersion;
  defaultPageSize: number;
  maxPageSize: number;
  defaultTimeout: number;
  retryAttempts: number;
  retryDelay: number;
}

// File upload configuration interface
export interface FileUploadConfig {
  maxFileSizeMB: number;
  maxImageSizeMB: number;
  allowedImageTypes: string[];
  allowedDocumentTypes: string[];
  imageQuality: number;
  thumbnailWidth: number;
  thumbnailHeight: number;
}

// Cache configuration interface
export interface CacheConfig {
  ttlSeconds: number;
  maxItems: number;
  keys: Record<string, string>;
}

// SEO configuration interface
export interface SeoConfig {
  defaultTitle: string;
  defaultDescription: string;
  defaultKeywords: string;
  defaultOgImage: string;
}

// Error code interface
export interface ErrorCode {
  code: string;
  message?: string;
  category: 'auth' | 'validation' | 'business' | 'system';
}