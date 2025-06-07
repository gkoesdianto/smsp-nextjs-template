/**
 * MVP Feature Set for SMS Perkasa B2B Platform
 * These are the core features for the initial launch
 */

interface MVPFeatures {
  // Commerce MVP Features
  FF_PRODUCT_CATALOG: boolean;
  FF_PRODUCT_SEARCH: boolean;
  FF_PRODUCT_CATEGORIES: boolean;
  FF_CART_BASIC: boolean;
  
  // Account MVP Features
  FF_USER_REGISTRATION: boolean;
  FF_USER_LOGIN: boolean;
  FF_USER_PROFILE: boolean;
  
  // Content MVP Features
  FF_STATIC_PAGES: boolean;
  FF_CONTACT_PAGE: boolean;
  
  // Support MVP Features
  FF_FAQ_BASIC: boolean;
  FF_CONTACT_FORM: boolean;
  
  // Disabled for MVP
  FF_CHECKOUT_FLOW: boolean;
  FF_PAYMENT_GATEWAY: boolean;
  FF_ORDER_MANAGEMENT: boolean;
  FF_RFQ_SYSTEM: boolean;
  FF_LIVE_CHAT: boolean;
  FF_EMAIL_CAMPAIGNS: boolean;
  FF_AB_TESTING: boolean;
  FF_ADVANCED_ANALYTICS: boolean;
}

export const MVP_FEATURES: MVPFeatures = {
  // Commerce MVP Features
  FF_PRODUCT_CATALOG: true,
  FF_PRODUCT_SEARCH: true,
  FF_PRODUCT_CATEGORIES: true,
  FF_CART_BASIC: true,
  
  // Account MVP Features
  FF_USER_REGISTRATION: true,
  FF_USER_LOGIN: true,
  FF_USER_PROFILE: true,
  
  // Content MVP Features
  FF_STATIC_PAGES: true,
  FF_CONTACT_PAGE: true,
  
  // Support MVP Features
  FF_FAQ_BASIC: true,
  FF_CONTACT_FORM: true,
  
  // Disabled for MVP
  FF_CHECKOUT_FLOW: false,
  FF_PAYMENT_GATEWAY: false,
  FF_ORDER_MANAGEMENT: false,
  FF_RFQ_SYSTEM: false,
  FF_LIVE_CHAT: false,
  FF_EMAIL_CAMPAIGNS: false,
  FF_AB_TESTING: false,
  FF_ADVANCED_ANALYTICS: false,
};

export default MVP_FEATURES;