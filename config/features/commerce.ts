/**
 * Commerce Feature Flags
 * Core e-commerce features configuration
 */

interface CommerceFeatures {
  // Phase 1: MVP - Browsing only (no transactions)
  productCatalog: boolean;             // Product listing page
  productDetails: boolean;             // Product detail pages
  productPricing: boolean;             // Display pricing information
  productSku: boolean;                 // Display SKU details
  productCategories: boolean;          // Category navigation
  basicSearch: boolean;                // Basic search functionality
  
  // Phase 2: Shopping Features
  shoppingCart: boolean;               // Add to cart functionality
  checkout: boolean;                   // Checkout flow
  orderConfirmation: boolean;          // Order success page
  paymentGateway: boolean;             // Payment processing
  orderManagement: boolean;            // Order history and tracking
  
  // Phase 3: Enhanced Features
  advancedSearch: boolean;             // Advanced search with filters
  productFilters: boolean;             // Category and attribute filters
  productComparison: boolean;          // Compare multiple products
  quickView: boolean;                  // Quick product preview
  inventoryDisplay: boolean;           // Show stock levels
  b2bPricing: boolean;                 // Business-specific pricing
  quotations: boolean;                 // Request for quote system
  
  // Phase 4: Advanced Features
  bulkOrdering: boolean;               // Bulk order functionality
  savedCarts: boolean;                 // Save cart for later
  reorderFunctionality: boolean;       // Quick reorder past purchases
  subscriptions: boolean;              // Recurring orders
  productConfigurator: boolean;        // Custom product builder
  dynamicPricing: boolean;             // Real-time price updates
}

export const COMMERCE_FEATURES: CommerceFeatures = {
  // Phase 1: MVP - Browsing only (no transactions)
  productCatalog: true,             // Product listing page
  productDetails: true,             // Product detail pages
  productPricing: true,             // Display pricing information
  productSku: true,                 // Display SKU details
  productCategories: true,          // Category navigation
  basicSearch: true,                // Basic search functionality
  
  // Phase 2: Shopping Features
  shoppingCart: false,              // Add to cart functionality
  checkout: false,                  // Checkout flow
  orderConfirmation: false,         // Order success page
  paymentGateway: false,            // Payment processing
  orderManagement: false,           // Order history and tracking
  
  // Phase 3: Enhanced Features
  advancedSearch: false,            // Advanced search with filters
  productFilters: false,            // Category and attribute filters
  productComparison: false,         // Compare multiple products
  quickView: false,                 // Quick product preview
  inventoryDisplay: false,          // Show stock levels
  b2bPricing: false,                // Business-specific pricing
  quotations: false,                // Request for quote system
  
  // Phase 4: Advanced Features
  bulkOrdering: false,              // Bulk order functionality
  savedCarts: false,                // Save cart for later
  reorderFunctionality: false,      // Quick reorder past purchases
  subscriptions: false,             // Recurring orders
  productConfigurator: false,       // Custom product builder
  dynamicPricing: false,            // Real-time price updates
};