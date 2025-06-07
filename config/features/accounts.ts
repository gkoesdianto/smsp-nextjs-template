/**
 * Account and Authentication Feature Flags
 * All account features disabled for MVP - browsing only, no transactions
 */

interface AccountFeatures {
  // Phase 1: MVP - No account features (browsing only)
  registration: boolean;              // User registration
  login: boolean;                     // User login
  profile: boolean;                   // User profile management
  
  // Phase 2: Basic Account Features
  guestCheckout: boolean;             // Allow checkout without account
  orderHistory: boolean;              // View past orders
  savedAddresses: boolean;            // Save delivery addresses
  wishlist: boolean;                  // Save products for later
  
  // Phase 3: B2B Features
  companyAccounts: boolean;           // Company account registration
  companyProfile: boolean;            // Company profile management
  npwpVerification: boolean;          // NPWP validation for businesses
  nikVerification: boolean;           // NIK/KTP validation
  multiUser: boolean;                 // Multiple users per company account
  userRoles: boolean;                 // Role-based access control
  
  // Phase 4: Advanced Features
  creditTerms: boolean;               // B2B credit payment terms
  approvalWorkflow: boolean;          // Multi-level order approval
  bulkUpload: boolean;                // CSV upload for bulk orders
  sso: boolean;                       // Single sign-on integration
  twoFactorAuth: boolean;             // Two-factor authentication
  socialLogin: boolean;               // Login with social providers
}

export const ACCOUNT_FEATURES: AccountFeatures = {
  // Phase 1: MVP - No account features (browsing only)
  registration: false,              // User registration
  login: false,                     // User login
  profile: false,                   // User profile management
  
  // Phase 2: Basic Account Features
  guestCheckout: false,             // Allow checkout without account
  orderHistory: false,              // View past orders
  savedAddresses: false,            // Save delivery addresses
  wishlist: false,                  // Save products for later
  
  // Phase 3: B2B Features
  companyAccounts: false,           // Company account registration
  companyProfile: false,            // Company profile management
  npwpVerification: false,          // NPWP validation for businesses
  nikVerification: false,           // NIK/KTP validation
  multiUser: false,                 // Multiple users per company account
  userRoles: false,                 // Role-based access control
  
  // Phase 4: Advanced Features
  creditTerms: false,               // B2B credit payment terms
  approvalWorkflow: false,          // Multi-level order approval
  bulkUpload: false,                // CSV upload for bulk orders
  sso: false,                       // Single sign-on integration
  twoFactorAuth: false,             // Two-factor authentication
  socialLogin: false,               // Login with social providers
};