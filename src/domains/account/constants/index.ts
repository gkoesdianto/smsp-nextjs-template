/**
 * Account Domain Constants
 * User roles, authentication, and account-related constants
 */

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

// Type exports
export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];