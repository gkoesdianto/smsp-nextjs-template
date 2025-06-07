/**
 * Customer Support Feature Flags
 * Basic support features enabled for MVP
 */

export const SUPPORT_FEATURES = {
  // Phase 1: MVP - Basic support
  contactForm: true,                // Basic contact form
  faqSection: true,                 // Frequently asked questions
  businessHours: true,              // Display business hours
  
  // Phase 2: Enhanced Features
  ticketSystem: false,              // Support ticket management
  orderTracking: false,             // Track order status
  returnRequests: false,            // Online return/exchange requests
  productInquiry: false,            // Product-specific questions
  
  // Phase 3: Advanced Features
  liveChat: false,                  // Real-time chat support
  chatbot: false,                   // AI-powered chat assistant
  knowledgeBase: false,             // Searchable help articles
  videoSupport: false,              // Video call support
  prioritySupport: false,           // VIP customer support
  
  // Phase 4: Full Features
  omnichannel: false,               // Unified support across channels
  sentimentAnalysis: false,         // Customer satisfaction tracking
  proactiveSupport: false,          // Predictive issue resolution
  communityForum: false,            // Customer community platform
  supportAnalytics: false,          // Support performance metrics
};