/**
 * Commerce Feature Flags
 * Core e-commerce features configuration
 */

export const COMMERCE_FEATURES = {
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