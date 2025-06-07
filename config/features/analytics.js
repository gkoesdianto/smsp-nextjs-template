/**
 * Analytics and Reporting Feature Flags
 * Basic analytics enabled for MVP
 */

export const ANALYTICS_FEATURES = {
  // Phase 1: MVP - Basic analytics
  pageViews: true,                  // Basic page view tracking
  basicMetrics: true,               // Visitors, bounce rate, etc.
  
  // Phase 2: Enhanced Features
  conversionTracking: false,        // E-commerce conversion tracking
  productAnalytics: false,          // Product performance metrics
  searchAnalytics: false,           // Search query analysis
  userJourneys: false,              // Basic user flow tracking
  
  // Phase 3: Advanced Features
  customDashboards: false,          // Customizable analytics dashboards
  exportReports: false,             // Data export capabilities
  realTimeAnalytics: false,         // Live visitor tracking
  cohortAnalysis: false,            // User cohort tracking
  abTesting: false,                 // A/B testing framework
  
  // Phase 4: Full Features
  predictiveAnalytics: false,       // AI-powered predictions
  customerLifetimeValue: false,     // CLV calculations
  attributionModeling: false,       // Multi-touch attribution
  heatmaps: false,                  // Click and scroll heatmaps
  sessionRecording: false,          // User session replay
  apiAnalytics: false,              // Analytics API access
};