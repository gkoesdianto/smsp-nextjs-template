// Master feature flags constants
// These are the default values that can be overridden by environment variables

// Feature flag naming convention: FF_<DOMAIN>_<FEATURE>
export const FEATURE_FLAGS = {
  // Commerce features - MVP focuses on browsing/display only
  FF_COMMERCE_PRODUCT_CATALOG: true,
  FF_COMMERCE_PRODUCT_DETAILS: true,
  FF_COMMERCE_PRODUCT_PRICING: true,
  FF_COMMERCE_SKU_DISPLAY: true,
  FF_COMMERCE_PRODUCT_CATEGORIES: true,
  FF_COMMERCE_BASIC_SEARCH: true,
  FF_COMMERCE_ADVANCED_SEARCH: false,
  FF_COMMERCE_CART: false,
  FF_COMMERCE_CHECKOUT: false,
  FF_COMMERCE_PAYMENT_GATEWAY: false,
  FF_COMMERCE_ORDER_MANAGEMENT: false,
  FF_COMMERCE_RFQ_SYSTEM: false,
  
  // Account features - not in MVP
  FF_ACCOUNT_REGISTRATION: false,
  FF_ACCOUNT_LOGIN: false,
  FF_ACCOUNT_PROFILE_MANAGEMENT: false,
  FF_ACCOUNT_COMPANY_UPGRADE: false,
  FF_ACCOUNT_KTP_VERIFICATION: false,
  FF_ACCOUNT_NPWP_VERIFICATION: false,
  
  // Content features - static pages and blog for MVP
  FF_CONTENT_BLOG: true,
  FF_CONTENT_BLOG_CATEGORIES: true,
  FF_CONTENT_BLOG_SEARCH: true,
  FF_CONTENT_ABOUT_US: true,
  FF_CONTENT_CONTACT_US: true,
  FF_CONTENT_TERMS_CONDITIONS: true,
  FF_CONTENT_PRIVACY_POLICY: true,
  FF_CONTENT_CAREERS: false,
  FF_CONTENT_CMS_INTEGRATION: false,
  
  // Marketing features - basic analytics only for MVP
  FF_MARKETING_EMAIL_CAMPAIGNS: false,
  FF_MARKETING_AB_TESTING: false,
  FF_MARKETING_LEAD_SCORING: false,
  FF_ANALYTICS_BASIC: true,
  FF_ANALYTICS_ADVANCED: false,
  
  // Support features - FAQ and contact form for MVP
  FF_SUPPORT_FAQ: true,
  FF_SUPPORT_CONTACT_FORM: true,
  FF_SUPPORT_LIVE_CHAT: false,
  FF_SUPPORT_TICKET_SYSTEM: false,
  FF_SUPPORT_WHATSAPP_INTEGRATION: false,
  
  // SEO features - essential for MVP
  FF_SEO_META_TAGS: true,
  FF_SEO_SITEMAP: true,
  FF_SEO_STRUCTURED_DATA: true,
  
  // Compliance features - not in MVP
  FF_COMPLIANCE_TAX_CALCULATOR: false,
  FF_COMPLIANCE_CERTIFICATES: false,
  FF_COMPLIANCE_INVOICING: false,
  
  // Logistics features - not in MVP
  FF_LOGISTICS_SHIPPING_CALCULATOR: false,
  FF_LOGISTICS_TRACKING: false,
  FF_LOGISTICS_MULTI_WAREHOUSE: false,
  
  // Experimental features
  FF_EXPERIMENTAL_PWA: false,
  FF_EXPERIMENTAL_OFFLINE_MODE: false,
  FF_EXPERIMENTAL_AI_RECOMMENDATIONS: false,
};

// Helper function to get feature flag value with environment override
export const getFeatureFlag = (flagName) => {
  const envOverride = process.env[`NEXT_PUBLIC_${flagName}`];
  if (envOverride !== undefined) {
    return envOverride === 'true';
  }
  return FEATURE_FLAGS[flagName] || false;
};

// Helper to check multiple features at once
export const areFeaturesEnabled = (...flagNames) => {
  return flagNames.every(flag => getFeatureFlag(flag));
};

// Helper to check if any feature is enabled
export const isAnyFeatureEnabled = (...flagNames) => {
  return flagNames.some(flag => getFeatureFlag(flag));
};