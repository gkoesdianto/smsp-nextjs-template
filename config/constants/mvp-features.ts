// Phase 1 MVP Feature Set
// Basic website with product browsing, pricing, SKU details, static pages, and blog

import type { FeatureFlagKey } from './features';

// MVP features interface
interface MVPFeatures {
  // Core commerce features for MVP - browsing only
  FF_COMMERCE_PRODUCT_CATALOG: boolean;
  FF_COMMERCE_PRODUCT_DETAILS: boolean;
  FF_COMMERCE_PRODUCT_PRICING: boolean;
  FF_COMMERCE_SKU_DISPLAY: boolean;
  FF_COMMERCE_PRODUCT_CATEGORIES: boolean;
  FF_COMMERCE_BASIC_SEARCH: boolean;
  
  // Static content pages
  FF_CONTENT_ABOUT_US: boolean;
  FF_CONTENT_CONTACT_US: boolean;
  FF_CONTENT_TERMS_CONDITIONS: boolean;
  FF_CONTENT_PRIVACY_POLICY: boolean;
  
  // Blog functionality
  FF_CONTENT_BLOG: boolean;
  FF_CONTENT_BLOG_CATEGORIES: boolean;
  FF_CONTENT_BLOG_SEARCH: boolean;
  
  // Basic support
  FF_SUPPORT_FAQ: boolean;
  FF_SUPPORT_CONTACT_FORM: boolean;
  
  // SEO and Analytics
  FF_SEO_META_TAGS: boolean;
  FF_SEO_SITEMAP: boolean;
  FF_ANALYTICS_BASIC: boolean;
}

// Post-MVP features interface
interface PostMVPFeatures {
  // Shopping functionality (Phase 2)
  FF_COMMERCE_CART: string;
  FF_COMMERCE_CHECKOUT: string;
  FF_COMMERCE_PAYMENT_GATEWAY: string;
  FF_COMMERCE_ORDER_MANAGEMENT: string;
  
  // Account features (Phase 2)
  FF_ACCOUNT_REGISTRATION: string;
  FF_ACCOUNT_LOGIN: string;
  FF_ACCOUNT_PROFILE_MANAGEMENT: string;
  
  // Advanced features (Phase 3+)
  FF_COMMERCE_RFQ_SYSTEM: string;
  FF_ACCOUNT_COMPANY_UPGRADE: string;
  FF_COMPLIANCE_TAX_CALCULATOR: string;
  FF_LOGISTICS_SHIPPING: string;
}

// Validation result interface
interface ValidationResult {
  isValid: boolean;
  missingFeatures: FeatureFlagKey[];
}

export const MVP_FEATURES: MVPFeatures = {
  // Core commerce features for MVP - browsing only
  FF_COMMERCE_PRODUCT_CATALOG: true,
  FF_COMMERCE_PRODUCT_DETAILS: true,
  FF_COMMERCE_PRODUCT_PRICING: true,
  FF_COMMERCE_SKU_DISPLAY: true,
  FF_COMMERCE_PRODUCT_CATEGORIES: true,
  FF_COMMERCE_BASIC_SEARCH: true,
  
  // Static content pages
  FF_CONTENT_ABOUT_US: true,
  FF_CONTENT_CONTACT_US: true,
  FF_CONTENT_TERMS_CONDITIONS: true,
  FF_CONTENT_PRIVACY_POLICY: true,
  
  // Blog functionality
  FF_CONTENT_BLOG: true,
  FF_CONTENT_BLOG_CATEGORIES: true,
  FF_CONTENT_BLOG_SEARCH: true,
  
  // Basic support
  FF_SUPPORT_FAQ: true,
  FF_SUPPORT_CONTACT_FORM: true,
  
  // SEO and Analytics
  FF_SEO_META_TAGS: true,
  FF_SEO_SITEMAP: true,
  FF_ANALYTICS_BASIC: true,
};

// Features NOT in MVP (future phases)
export const POST_MVP_FEATURES: PostMVPFeatures = {
  // Shopping functionality (Phase 2)
  FF_COMMERCE_CART: 'Phase 2',
  FF_COMMERCE_CHECKOUT: 'Phase 2',
  FF_COMMERCE_PAYMENT_GATEWAY: 'Phase 2',
  FF_COMMERCE_ORDER_MANAGEMENT: 'Phase 2',
  
  // Account features (Phase 2)
  FF_ACCOUNT_REGISTRATION: 'Phase 2',
  FF_ACCOUNT_LOGIN: 'Phase 2',
  FF_ACCOUNT_PROFILE_MANAGEMENT: 'Phase 2',
  
  // Advanced features (Phase 3+)
  FF_COMMERCE_RFQ_SYSTEM: 'Phase 3',
  FF_ACCOUNT_COMPANY_UPGRADE: 'Phase 3',
  FF_COMPLIANCE_TAX_CALCULATOR: 'Phase 4',
  FF_LOGISTICS_SHIPPING: 'Phase 4',
};

// MVP validation - ensures all required features are enabled
export const validateMVPFeatures = (currentFeatures: Partial<Record<FeatureFlagKey, boolean>>): ValidationResult => {
  const missingFeatures: FeatureFlagKey[] = [];
  
  Object.entries(MVP_FEATURES).forEach(([feature, required]) => {
    if (required && !currentFeatures[feature as FeatureFlagKey]) {
      missingFeatures.push(feature as FeatureFlagKey);
    }
  });
  
  return {
    isValid: missingFeatures.length === 0,
    missingFeatures,
  };
};