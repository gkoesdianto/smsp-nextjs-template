/**
 * Analytics and Reporting Feature Flags
 * Basic analytics enabled for MVP
 */

interface AnalyticsFeatures {
  // Phase 1: MVP - Basic analytics
  pageViews: boolean;                  // Basic page view tracking
  basicMetrics: boolean;               // Visitors, bounce rate, etc.
  
  // Phase 2: Enhanced Features
  conversionTracking: boolean;         // E-commerce conversion tracking
  productAnalytics: boolean;           // Product performance metrics
  searchAnalytics: boolean;            // Search query analysis
  userJourneys: boolean;               // Basic user flow tracking
  
  // Phase 3: Advanced Features
  customDashboards: boolean;           // Customizable analytics dashboards
  exportReports: boolean;              // Data export capabilities
  realTimeAnalytics: boolean;          // Live visitor tracking
  cohortAnalysis: boolean;             // User cohort tracking
  abTesting: boolean;                  // A/B testing framework
  
  // Phase 4: Full Features
  predictiveAnalytics: boolean;        // AI-powered predictions
  customerLifetimeValue: boolean;      // CLV calculations
  attributionModeling: boolean;        // Multi-touch attribution
  heatmaps: boolean;                   // Click and scroll heatmaps
  sessionRecording: boolean;           // User session replay
  apiAnalytics: boolean;               // Analytics API access
}

export const ANALYTICS_FEATURES: AnalyticsFeatures = {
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