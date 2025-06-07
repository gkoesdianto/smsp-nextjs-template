/**
 * Marketing and Promotion Feature Flags
 * Basic analytics enabled for MVP
 */

export const MARKETING_FEATURES = {
  // Phase 1: MVP - Basic tracking
  googleAnalytics: true,            // Basic page view tracking
  basicSEO: true,                   // Meta tags and sitemap
  
  // Phase 2: Enhanced Features
  promotions: false,                // Promotional campaigns
  discountCodes: false,             // Coupon code system
  banners: false,                   // Promotional banners
  newsletter: false,                // Email newsletter signup
  productReviews: false,            // Customer reviews and ratings
  
  // Phase 3: Advanced Features
  tieredPricing: false,             // Volume-based pricing
  bundleDeals: false,               // Product bundle promotions
  flashSales: false,                // Time-limited offers
  referralProgram: false,           // Customer referral rewards
  abandonedCart: false,             // Cart abandonment recovery
  
  // Phase 4: Full Features
  personalization: false,           // Personalized recommendations
  aiRecommendations: false,         // AI-powered product suggestions
  marketingAutomation: false,       // Automated campaign workflows
  socialCommerce: false,            // Social media integration
  influencerTracking: false,        // Influencer campaign tracking
  advancedAnalytics: false,         // Conversion funnels, heatmaps
};