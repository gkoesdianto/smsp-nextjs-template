// Phase 1 MVP Feature Set
// Basic website with product browsing, pricing, SKU details, static pages, and blog

export const MVP_FEATURES = {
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
export const POST_MVP_FEATURES = {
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
export const validateMVPFeatures = (currentFeatures) => {
  const missingFeatures = [];
  
  Object.entries(MVP_FEATURES).forEach(([feature, required]) => {
    if (required && !currentFeatures[feature]) {
      missingFeatures.push(feature);
    }
  });
  
  return {
    isValid: missingFeatures.length === 0,
    missingFeatures,
  };
};