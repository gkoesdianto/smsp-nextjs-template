/**
 * Commerce Feature Flags
 * Core e-commerce features configuration
 */

interface CommerceFeatures {
  // Phase 1: MVP - Basic commerce
  productCatalog: boolean;             // Product listing and details
  shoppingCart: boolean;               // Add to cart functionality
  checkout: boolean;                   // Basic checkout flow
  orderConfirmation: boolean;          // Order success page
  
  // Phase 2: Enhanced Features
  productSearch: boolean;              // Advanced search with filters
  productFilters: boolean;             // Category and attribute filters
  productComparison: boolean;          // Compare multiple products
  quickView: boolean;                  // Quick product preview
  inventoryDisplay: boolean;           // Show stock levels
  
  // Phase 3: Advanced Features
  b2bPricing: boolean;                 // Business-specific pricing
  quotations: boolean;                 // Request for quote system
  bulkOrdering: boolean;               // Bulk order functionality
  savedCarts: boolean;                 // Save cart for later
  reorderFunctionality: boolean;       // Quick reorder past purchases
  
  // Phase 4: Full Features
  subscriptions: boolean;              // Recurring orders
  productConfigurator: boolean;        // Custom product builder
  dynamicPricing: boolean;             // Real-time price updates
  auctionSystem: boolean;              // Bidding functionality
  marketplace: boolean;                // Multi-vendor support
}

export const COMMERCE_FEATURES: CommerceFeatures = {
  // Phase 1: MVP - Basic commerce
  productCatalog: true,             // Product listing and details
  shoppingCart: true,               // Add to cart functionality
  checkout: true,                   // Basic checkout flow
  orderConfirmation: true,          // Order success page
  
  // Phase 2: Enhanced Features
  productSearch: false,             // Advanced search with filters
  productFilters: false,            // Category and attribute filters
  productComparison: false,         // Compare multiple products
  quickView: false,                 // Quick product preview
  inventoryDisplay: false,          // Show stock levels
  
  // Phase 3: Advanced Features
  b2bPricing: false,                // Business-specific pricing
  quotations: false,                // Request for quote system
  bulkOrdering: false,              // Bulk order functionality
  savedCarts: false,                // Save cart for later
  reorderFunctionality: false,      // Quick reorder past purchases
  
  // Phase 4: Full Features
  subscriptions: false,             // Recurring orders
  productConfigurator: false,       // Custom product builder
  dynamicPricing: false,            // Real-time price updates
  auctionSystem: false,             // Bidding functionality
  marketplace: false,               // Multi-vendor support
};