/**
 * Application constants
 * Immutable values used throughout the SMS Perkasa platform
 */

// Application metadata
export const APP_CONSTANTS = {
  DEFAULT_LOCALE: 'id-ID',
  SUPPORTED_LOCALES: ['id-ID', 'en-US'] as const,
  TIMEZONE: 'Asia/Jakarta',
  CURRENCY: 'IDR',
  COUNTRY_CODE: 'ID',
} as const;

// Authentication constants
export const AUTH_CONSTANTS = {
  TOKEN_EXPIRY_DAYS: 7,
  REFRESH_TOKEN_EXPIRY_DAYS: 30,
  SESSION_IDLE_TIMEOUT_MINUTES: 30,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION_MINUTES: 15,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_REQUIRE_UPPERCASE: true,
  PASSWORD_REQUIRE_LOWERCASE: true,
  PASSWORD_REQUIRE_NUMBER: true,
  PASSWORD_REQUIRE_SPECIAL: true,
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

// Indonesian business constants
export const INDONESIAN_BUSINESS_CONSTANTS = {
  NPWP_LENGTH: 15,
  NIK_LENGTH: 16,
  COMPANY_NPWP_PREFIX: ['01', '02', '21', '31'],
  TAX_INVOICE_PREFIX: '010',
  VAT_RATE: 0.11, // 11% PPN
  PPH_RATE: 0.025, // 2.5% PPh
  MIN_ORDER_VALUE_IDR: 100000,
} as const;

// Order status constants
export const ORDER_STATUS = {
  DRAFT: 'DRAFT',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PAYMENT_CONFIRMED: 'PAYMENT_CONFIRMED',
  PROCESSING: 'PROCESSING',
  READY_TO_SHIP: 'READY_TO_SHIP',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;

// Payment status constants
export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;

// Shipping constants
export const SHIPPING_CONSTANTS = {
  PROVIDERS: {
    JNE: 'JNE',
    TIKI: 'TIKI',
    ANTERAJA: 'ANTERAJA',
    INTERNAL: 'INTERNAL',
  },
  SERVICE_TYPES: {
    REG: 'REG', // Regular
    YES: 'YES', // Yakin Esok Sampai
    OKE: 'OKE', // Ongkos Kirim Ekonomis
    JTR: 'JTR', // JNE Trucking
  },
  PACKAGE_TYPES: {
    DOCUMENT: 'DOCUMENT',
    SMALL: 'SMALL',
    MEDIUM: 'MEDIUM',
    LARGE: 'LARGE',
    CARGO: 'CARGO',
  },
  MAX_WEIGHT_KG: 30,
  MAX_DIMENSION_CM: 150,
} as const;

// Product constants
export const PRODUCT_CONSTANTS = {
  CATEGORIES: {
    STEEL_BEAM: 'STEEL_BEAM',
    STEEL_PIPE: 'STEEL_PIPE',
    STEEL_SHEET: 'STEEL_SHEET',
    STEEL_WIRE: 'STEEL_WIRE',
    STEEL_REBAR: 'STEEL_REBAR',
    CEMENT: 'CEMENT',
    BRICK: 'BRICK',
    SAND: 'SAND',
    GRAVEL: 'GRAVEL',
    OTHER: 'OTHER',
  },
  UNITS: {
    PIECE: 'PCS',
    KILOGRAM: 'KG',
    TON: 'TON',
    METER: 'M',
    SQUARE_METER: 'M2',
    CUBIC_METER: 'M3',
    LITER: 'L',
    PACK: 'PACK',
    BOX: 'BOX',
    SHEET: 'SHEET',
  },
  MIN_ORDER_QUANTITY: 1,
  MAX_ORDER_QUANTITY: 10000,
} as const;

// User roles and permissions
export const USER_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  COMPANY_OWNER: 'COMPANY_OWNER',
  COMPANY_ADMIN: 'COMPANY_ADMIN',
  PURCHASER: 'PURCHASER',
  APPROVER: 'APPROVER',
  FINANCE: 'FINANCE',
  WAREHOUSE: 'WAREHOUSE',
  GUEST: 'GUEST',
} as const;

// Approval workflow constants
export const APPROVAL_CONSTANTS = {
  LEVELS: {
    LEVEL_1: 'LEVEL_1', // Direct supervisor
    LEVEL_2: 'LEVEL_2', // Department head
    LEVEL_3: 'LEVEL_3', // Finance
    LEVEL_4: 'LEVEL_4', // Director
  },
  THRESHOLDS: {
    LEVEL_1_MAX_IDR: 10000000, // 10M
    LEVEL_2_MAX_IDR: 50000000, // 50M
    LEVEL_3_MAX_IDR: 200000000, // 200M
    LEVEL_4_ABOVE_IDR: 200000000, // Above 200M
  },
  STATUS: {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    ESCALATED: 'ESCALATED',
  },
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

// Type exports
export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];
export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];
export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];
export type ProductCategory = typeof PRODUCT_CONSTANTS.CATEGORIES[keyof typeof PRODUCT_CONSTANTS.CATEGORIES];
export type ProductUnit = typeof PRODUCT_CONSTANTS.UNITS[keyof typeof PRODUCT_CONSTANTS.UNITS];
export type ShippingProvider = typeof SHIPPING_CONSTANTS.PROVIDERS[keyof typeof SHIPPING_CONSTANTS.PROVIDERS];
export type ApprovalLevel = typeof APPROVAL_CONSTANTS.LEVELS[keyof typeof APPROVAL_CONSTANTS.LEVELS];
export type ApprovalStatus = typeof APPROVAL_CONSTANTS.STATUS[keyof typeof APPROVAL_CONSTANTS.STATUS];