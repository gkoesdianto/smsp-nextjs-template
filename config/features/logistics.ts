/**
 * Logistics and Shipping Feature Flags
 * All logistics features disabled for MVP - manual processing
 */

interface LogisticsFeatures {
  // Phase 1: MVP - No logistics features
  shippingCalculator: boolean;        // Real-time shipping rates
  trackingIntegration: boolean;       // Shipment tracking
  
  // Phase 2: Enhanced Features
  multipleCarriers: boolean;          // Multiple shipping options
  shippingRules: boolean;             // Complex shipping rules
  warehouseManagement: boolean;       // Basic inventory locations
  deliveryScheduling: boolean;        // Scheduled delivery options
  
  // Phase 3: Advanced Features
  realTimeInventory: boolean;         // Live inventory tracking
  dropshipping: boolean;              // Direct vendor shipping
  splitShipments: boolean;            // Order splitting logic
  internationalShipping: boolean;     // Cross-border shipping
  returnsManagement: boolean;         // Automated returns processing
  
  // Phase 4: Full Features
  routeOptimization: boolean;         // Delivery route planning
  lastMileTracking: boolean;          // Real-time delivery tracking
  warehouseAutomation: boolean;       // WMS integration
  predictiveInventory: boolean;       // AI inventory forecasting
  supplyChainVisibility: boolean;    // End-to-end tracking
}

export const LOGISTICS_FEATURES: LogisticsFeatures = {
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