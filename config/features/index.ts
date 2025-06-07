/**
 * Central export for all feature flags
 * Import specific feature sets as needed in your components
 */

import { COMMERCE_FEATURES } from './commerce';
import { ACCOUNT_FEATURES } from './accounts';
import { CONTENT_FEATURES } from './content';
import { MARKETING_FEATURES } from './marketing';
import { SUPPORT_FEATURES } from './support';
import { COMPLIANCE_FEATURES } from './compliance';
import { LOGISTICS_FEATURES } from './logistics';
import { ANALYTICS_FEATURES } from './analytics';
import { EXPERIMENTAL_FEATURES } from './experimental';

export {
  COMMERCE_FEATURES,
  ACCOUNT_FEATURES,
  CONTENT_FEATURES,
  MARKETING_FEATURES,
  SUPPORT_FEATURES,
  COMPLIANCE_FEATURES,
  LOGISTICS_FEATURES,
  ANALYTICS_FEATURES,
  EXPERIMENTAL_FEATURES,
};

// Type definitions for feature domains
type FeatureDomain = 
  | 'commerce'
  | 'account'
  | 'content'
  | 'marketing'
  | 'support'
  | 'compliance'
  | 'logistics'
  | 'analytics'
  | 'experimental';

// Union type of all feature keys
type CommerceFeatureKey = keyof typeof COMMERCE_FEATURES;
type AccountFeatureKey = keyof typeof ACCOUNT_FEATURES;
type ContentFeatureKey = keyof typeof CONTENT_FEATURES;
type MarketingFeatureKey = keyof typeof MARKETING_FEATURES;
type SupportFeatureKey = keyof typeof SUPPORT_FEATURES;
type ComplianceFeatureKey = keyof typeof COMPLIANCE_FEATURES;
type LogisticsFeatureKey = keyof typeof LOGISTICS_FEATURES;
type AnalyticsFeatureKey = keyof typeof ANALYTICS_FEATURES;
type ExperimentalFeatureKey = keyof typeof EXPERIMENTAL_FEATURES;

// Mapping of domains to their feature keys
interface FeatureKeyMap {
  commerce: CommerceFeatureKey;
  account: AccountFeatureKey;
  content: ContentFeatureKey;
  marketing: MarketingFeatureKey;
  support: SupportFeatureKey;
  compliance: ComplianceFeatureKey;
  logistics: LogisticsFeatureKey;
  analytics: AnalyticsFeatureKey;
  experimental: ExperimentalFeatureKey;
}

// Aggregate feature check utility
export const isFeatureEnabled = (domain: FeatureDomain, feature: string): boolean => {
  const features = {
    commerce: COMMERCE_FEATURES,
    account: ACCOUNT_FEATURES,
    content: CONTENT_FEATURES,
    marketing: MARKETING_FEATURES,
    support: SUPPORT_FEATURES,
    compliance: COMPLIANCE_FEATURES,
    logistics: LOGISTICS_FEATURES,
    analytics: ANALYTICS_FEATURES,
    experimental: EXPERIMENTAL_FEATURES,
  };
  
  const domainFeatures = features[domain];
  if (!domainFeatures) return false;
  
  return (domainFeatures as any)[feature] ?? false;
}

// Type-safe feature check functions for each domain
export const isCommerceFeatureEnabled = (feature: CommerceFeatureKey): boolean => 
  COMMERCE_FEATURES[feature];

export const isAccountFeatureEnabled = (feature: AccountFeatureKey): boolean => 
  ACCOUNT_FEATURES[feature];

export const isContentFeatureEnabled = (feature: ContentFeatureKey): boolean => 
  CONTENT_FEATURES[feature];

export const isMarketingFeatureEnabled = (feature: MarketingFeatureKey): boolean => 
  MARKETING_FEATURES[feature];

export const isSupportFeatureEnabled = (feature: SupportFeatureKey): boolean => 
  SUPPORT_FEATURES[feature];

export const isComplianceFeatureEnabled = (feature: ComplianceFeatureKey): boolean => 
  COMPLIANCE_FEATURES[feature];

export const isLogisticsFeatureEnabled = (feature: LogisticsFeatureKey): boolean => 
  LOGISTICS_FEATURES[feature];

export const isAnalyticsFeatureEnabled = (feature: AnalyticsFeatureKey): boolean => 
  ANALYTICS_FEATURES[feature];

export const isExperimentalFeatureEnabled = (feature: ExperimentalFeatureKey): boolean => 
  EXPERIMENTAL_FEATURES[feature];