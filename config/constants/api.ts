/**
 * API endpoint constants
 */

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
export const GRAPHQL_ENDPOINT = `${API_BASE_URL}/graphql`;

// API versions
export const API_VERSION = 'v1';

// API endpoints
export const API_ENDPOINTS = {
  // Account endpoints
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    REGISTER: '/auth/register',
    VERIFY_EMAIL: '/auth/verify-email',
    RESET_PASSWORD: '/auth/reset-password',
  },
  
  // Commerce endpoints
  PRODUCTS: {
    LIST: '/products',
    DETAIL: '/products/:id',
    SEARCH: '/products/search',
    CATEGORIES: '/products/categories',
  },
  
  // Cart endpoints
  CART: {
    GET: '/cart',
    ADD: '/cart/items',
    UPDATE: '/cart/items/:id',
    REMOVE: '/cart/items/:id',
    CLEAR: '/cart/clear',
  },
  
  // Order endpoints
  ORDERS: {
    CREATE: '/orders',
    LIST: '/orders',
    DETAIL: '/orders/:id',
    CANCEL: '/orders/:id/cancel',
  },
} as const;

// API timeouts
export const API_TIMEOUT = {
  DEFAULT: 30000, // 30 seconds
  UPLOAD: 300000, // 5 minutes
  DOWNLOAD: 600000, // 10 minutes
} as const;

// API retry configuration
export const API_RETRY = {
  MAX_ATTEMPTS: 3,
  DELAY: 1000, // 1 second
  BACKOFF_MULTIPLIER: 2,
} as const;