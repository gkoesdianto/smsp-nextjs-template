/**
 * Central export for all feature flags
 * Import specific feature sets as needed in your components
 */

export { COMMERCE_FEATURES } from './commerce';
export { ACCOUNT_FEATURES } from './accounts';
export { CONTENT_FEATURES } from './content';
export { MARKETING_FEATURES } from './marketing';
export { SUPPORT_FEATURES } from './support';
export { COMPLIANCE_FEATURES } from './compliance';
export { LOGISTICS_FEATURES } from './logistics';
export { ANALYTICS_FEATURES } from './analytics';
export { EXPERIMENTAL_FEATURES } from './experimental';

// Aggregate feature check utility
export const isFeatureEnabled = (domain, feature) => {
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
  
  return features[domain]?.[feature] ?? false;
};