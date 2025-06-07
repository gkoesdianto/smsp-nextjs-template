/**
 * Content Management Feature Flags
 * Basic content features enabled for MVP
 */

export const CONTENT_FEATURES = {
  // Phase 1: MVP - Basic content
  staticPages: true,                // About, Terms, Privacy pages
  faq: true,                        // Frequently asked questions
  contactInfo: true,                // Contact information display
  
  // Phase 2: Enhanced Features
  blog: false,                      // Company blog/news
  productGuides: false,             // How-to guides for products
  technicalDocs: false,             // Technical documentation
  certifications: false,            // Product certifications display
  
  // Phase 3: Advanced Features
  multiLanguage: false,             // Multiple language support
  contentVersioning: false,         // Track content changes
  contentScheduling: false,         // Schedule content publishing
  richMediaLibrary: false,          // Advanced media management
  
  // Phase 4: Full Features
  personalization: false,           // Personalized content delivery
  aiGeneratedContent: false,        // AI-assisted content creation
  contentAnalytics: false,          // Content performance tracking
  dynamicSEO: false,                // Dynamic SEO optimization
  contentAPI: false,                // Headless CMS capabilities
};