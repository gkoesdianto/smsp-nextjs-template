/**
 * Marketing and Promotion Feature Flags
 * Basic analytics enabled for MVP
 */

interface MarketingFeatures {
  // Phase 1: MVP - Basic tracking
  googleAnalytics: boolean;            // Basic page view tracking
  basicSEO: boolean;                   // Meta tags and sitemap
  
  // Phase 2: Enhanced Features
  promotions: boolean;                 // Promotional campaigns
  discountCodes: boolean;              // Coupon code system
  banners: boolean;                    // Promotional banners
  newsletter: boolean;                 // Email newsletter signup
  productReviews: boolean;             // Customer reviews and ratings
  
  // Phase 3: Advanced Features
  tieredPricing: boolean;              // Volume-based pricing
  bundleDeals: boolean;                // Product bundle promotions
  flashSales: boolean;                 // Time-limited offers
  referralProgram: boolean;            // Customer referral rewards
  abandonedCart: boolean;              // Cart abandonment recovery
  
  // Phase 4: Full Features
  personalization: boolean;            // Personalized recommendations
  aiRecommendations: boolean;          // AI-powered product suggestions
  marketingAutomation: boolean;        // Automated campaign workflows
  socialCommerce: boolean;             // Social media integration
  influencerTracking: boolean;         // Influencer campaign tracking
  advancedAnalytics: boolean;          // Conversion funnels, heatmaps
}

export const MARKETING_FEATURES: MarketingFeatures = {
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