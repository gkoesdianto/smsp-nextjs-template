/**
 * MVP Feature Set for SMS Perkasa B2B Platform
 * These are the core features for the initial launch
 */

export const MVP_FEATURES = {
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