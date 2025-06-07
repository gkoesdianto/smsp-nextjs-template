/**
 * Compliance and Regulatory Feature Flags
 * All compliance features disabled for MVP
 */

export const COMPLIANCE_FEATURES = {
  // Phase 1: MVP - No compliance features
  cookieConsent: false,             // Cookie consent banner
  privacyControls: false,           // User privacy preferences
  
  // Phase 2: Enhanced Features
  gdprCompliance: false,            // GDPR data management
  dataExport: false,                // User data export
  dataErasure: false,               // Right to be forgotten
  consentManagement: false,         // Marketing consent tracking
  
  // Phase 3: Advanced Features
  auditLogging: false,              // Comprehensive audit trails
  dataRetention: false,             // Automated data retention policies
  legalHolds: false,                // Legal hold management
  encryptionAtRest: false,          // Data encryption features
  
  // Phase 4: Full Features
  regulatoryReporting: false,       // Automated compliance reports
  crossBorderCompliance: false,     // Multi-jurisdiction compliance
  certificationTracking: false,     // ISO, SOC2 compliance tracking
  riskAssessment: false,            // Automated risk assessments
  complianceAPI: false,             // Compliance data API
};