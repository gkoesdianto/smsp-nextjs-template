/**
 * Logistics and Shipping Feature Flags
 * All logistics features disabled for MVP - manual processing
 */

export const LOGISTICS_FEATURES = {
  // Phase 1: MVP - No logistics features
  shippingCalculator: false,        // Real-time shipping rates
  trackingIntegration: false,       // Shipment tracking
  
  // Phase 2: Enhanced Features
  multipleCarriers: false,          // Multiple shipping options
  shippingRules: false,             // Complex shipping rules
  warehouseManagement: false,       // Basic inventory locations
  deliveryScheduling: false,        // Scheduled delivery options
  
  // Phase 3: Advanced Features
  realTimeInventory: false,         // Live inventory tracking
  dropshipping: false,              // Direct vendor shipping
  splitShipments: false,            // Order splitting logic
  internationalShipping: false,     // Cross-border shipping
  returnsManagement: false,         // Automated returns processing
  
  // Phase 4: Full Features
  routeOptimization: false,         // Delivery route planning
  lastMileTracking: false,          // Real-time delivery tracking
  warehouseAutomation: false,       // WMS integration
  predictiveInventory: false,       // AI inventory forecasting
  supplyChainVisibility: false,    // End-to-end tracking
};