/**
 * Application-level constants
 * Global configuration values used throughout the platform
 */

// Application metadata
export const APP_CONSTANTS = {
  DEFAULT_LOCALE: 'id-ID',
  SUPPORTED_LOCALES: ['id-ID', 'en-US'] as const,
  TIMEZONE: 'Asia/Jakarta',
  CURRENCY: 'IDR',
  COUNTRY_CODE: 'ID',
} as const;

// API constants
export const API_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  API_VERSION: 'v1',
  DEFAULT_TIMEOUT_MS: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_MS: 1000,
} as const;

// File upload constants
export const FILE_UPLOAD_CONSTANTS = {
  MAX_FILE_SIZE_MB: 10,
  MAX_IMAGE_SIZE_MB: 5,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  IMAGE_QUALITY: 0.85,
  THUMBNAIL_WIDTH: 300,
  THUMBNAIL_HEIGHT: 300,
} as const;

// Cache keys
export const CACHE_KEYS = {
  USER_SESSION: 'user:session',
  USER_PROFILE: 'user:profile',
  COMPANY_PROFILE: 'company:profile',
  PRODUCT_LIST: 'product:list',
  PRODUCT_DETAIL: 'product:detail',
  CART_ITEMS: 'cart:items',
  SHIPPING_RATES: 'shipping:rates',
  EXCHANGE_RATES: 'exchange:rates',
} as const;

// Error codes
export const ERROR_CODES = {
  // Authentication errors (1xxx)
  AUTH_INVALID_CREDENTIALS: 'E1001',
  AUTH_TOKEN_EXPIRED: 'E1002',
  AUTH_UNAUTHORIZED: 'E1003',
  AUTH_ACCOUNT_LOCKED: 'E1004',
  
  // Validation errors (2xxx)
  VALIDATION_INVALID_NPWP: 'E2001',
  VALIDATION_INVALID_NIK: 'E2002',
  VALIDATION_INVALID_EMAIL: 'E2003',
  VALIDATION_INVALID_PHONE: 'E2004',
  
  // Business errors (3xxx)
  BUSINESS_INSUFFICIENT_STOCK: 'E3001',
  BUSINESS_MIN_ORDER_NOT_MET: 'E3002',
  BUSINESS_APPROVAL_REQUIRED: 'E3003',
  BUSINESS_PAYMENT_FAILED: 'E3004',
  
  // System errors (9xxx)
  SYSTEM_INTERNAL_ERROR: 'E9001',
  SYSTEM_SERVICE_UNAVAILABLE: 'E9002',
  SYSTEM_RATE_LIMIT_EXCEEDED: 'E9003',
} as const;

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMMM YYYY',
  DISPLAY_WITH_TIME: 'DD MMMM YYYY HH:mm',
  API: 'YYYY-MM-DD',
  API_WITH_TIME: 'YYYY-MM-DD HH:mm:ss',
  INVOICE: 'DD/MM/YYYY',
} as const;

// Regular expressions
export const REGEX_PATTERNS = {
  NPWP: /^\d{2}\.\d{3}\.\d{3}\.\d{1}-\d{3}\.\d{3}$/,
  NIK: /^\d{16}$/,
  PHONE_ID: /^(\+62|62|0)8[1-9][0-9]{6,10}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  POSTAL_CODE_ID: /^\d{5}$/,
} as const;

// SEO constants
export const SEO_CONSTANTS = {
  DEFAULT_TITLE: 'SMS Perkasa - B2B Steel & Building Materials',
  DEFAULT_DESCRIPTION: 'Platform B2B terpercaya untuk kebutuhan baja dan material bangunan di Indonesia. Harga transparan, pengiriman ke seluruh Indonesia.',
  DEFAULT_KEYWORDS: 'baja, steel, material bangunan, B2B, Indonesia, konstruksi, wholesale',
  DEFAULT_OG_IMAGE: '/images/og-default.png',
} as const;