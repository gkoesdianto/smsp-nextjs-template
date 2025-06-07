/**
 * Account and Authentication Feature Flags
 * All account features disabled for MVP - basic checkout without login
 */

interface AccountFeatures {
  // Phase 1: MVP - No account features
  registration: boolean;              // User registration
  login: boolean;                     // User login
  guestCheckout: boolean;             // Allow checkout without account
  
  // Phase 2: Enhanced Features
  profile: boolean;                   // User profile management
  orderHistory: boolean;              // View past orders
  savedAddresses: boolean;            // Save delivery addresses
  wishlist: boolean;                  // Save products for later
  
  // Phase 3: Advanced Features
  b2bAccounts: boolean;               // Business account management
  multiUser: boolean;                 // Multiple users per business account
  creditTerms: boolean;               // B2B credit payment terms
  bulkOrdering: boolean;              // CSV upload for bulk orders
  approvalWorkflow: boolean;          // Multi-level order approval
  
  // Phase 4: Full Features
  sso: boolean;                       // Single sign-on integration
  twoFactorAuth: boolean;             // Two-factor authentication
  passwordless: boolean;              // Passwordless login options
  socialLogin: boolean;               // Login with social providers
  accountSwitching: boolean;          // Switch between multiple accounts
}

export const ACCOUNT_FEATURES: AccountFeatures = {
  // Phase 1: MVP - No account features
  registration: false,              // User registration
  login: false,                     // User login
  guestCheckout: true,              // Allow checkout without account
  
  // Phase 2: Enhanced Features
  profile: false,                   // User profile management
  orderHistory: false,              // View past orders
  savedAddresses: false,            // Save delivery addresses
  wishlist: false,                  // Save products for later
  
  // Phase 3: Advanced Features
  b2bAccounts: false,               // Business account management
  multiUser: false,                 // Multiple users per business account
  creditTerms: false,               // B2B credit payment terms
  bulkOrdering: false,              // CSV upload for bulk orders
  approvalWorkflow: false,          // Multi-level order approval
  
  // Phase 4: Full Features
  sso: false,                       // Single sign-on integration
  twoFactorAuth: false,             // Two-factor authentication
  passwordless: false,              // Passwordless login options
  socialLogin: false,               // Login with social providers
  accountSwitching: false,          // Switch between multiple accounts
};