/**
 * Feature Flag Management System
 * Centralized feature flag configuration with environment overrides
 */

import { FEATURE_FLAGS } from '../constants/features.js';
import { MVP_FEATURES } from '../constants/mvp-features.js';

// Import domain-specific feature configurations
import { COMMERCE_FEATURES } from './commerce.js';
import { ACCOUNT_FEATURES } from './accounts.js';
import { CONTENT_FEATURES } from './content.js';
import { MARKETING_FEATURES } from './marketing.js';
import { SUPPORT_FEATURES } from './support.js';
import { COMPLIANCE_FEATURES } from './compliance.js';
import { LOGISTICS_FEATURES } from './logistics.js';
import { ANALYTICS_FEATURES } from './analytics.js';
import { EXPERIMENTAL_FEATURES } from './experimental.js';

/**
 * Get environment overrides for feature flags
 */
function getEnvironmentOverrides() {
  const overrides = {};
  
  // Check for environment variables that override feature flags
  Object.keys(FEATURE_FLAGS).forEach(flag => {
    const envKey = `NEXT_PUBLIC_${flag}`;
    if (process.env[envKey] !== undefined) {
      overrides[flag] = process.env[envKey] === 'true';
    }
  });
  
  // Also check for FEATURE_OVERRIDES JSON
  if (process.env.FEATURE_OVERRIDES) {
    try {
      const jsonOverrides = JSON.parse(process.env.FEATURE_OVERRIDES);
      Object.assign(overrides, jsonOverrides);
    } catch (e) {
      console.error('Failed to parse FEATURE_OVERRIDES:', e);
    }
  }
  
  return overrides;
}

/**
 * Merge all feature configurations with overrides
 */
export const FEATURES = {
  // Domain features
  ...COMMERCE_FEATURES,
  ...ACCOUNT_FEATURES,
  ...CONTENT_FEATURES,
  ...MARKETING_FEATURES,
  ...SUPPORT_FEATURES,
  ...COMPLIANCE_FEATURES,
  ...LOGISTICS_FEATURES,
  ...ANALYTICS_FEATURES,
  ...EXPERIMENTAL_FEATURES,
  
  // Environment overrides (highest priority)
  ...getEnvironmentOverrides(),
};

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(featureName) {
  return FEATURES[featureName] === true;
}

/**
 * Check if all features are enabled
 */
export function areAllFeaturesEnabled(...featureNames) {
  return featureNames.every(name => isFeatureEnabled(name));
}

/**
 * Check if any feature is enabled
 */
export function isAnyFeatureEnabled(...featureNames) {
  return featureNames.some(name => isFeatureEnabled(name));
}

/**
 * Get features by domain
 */
export function getFeaturesByDomain(domain) {
  const domainPrefix = `FF_${domain.toUpperCase()}_`;
  return Object.keys(FEATURES)
    .filter(key => key.startsWith(domainPrefix))
    .reduce((acc, key) => {
      acc[key] = FEATURES[key];
      return acc;
    }, {});
}

/**
 * Check if MVP features are ready
 */
export function isMVPReady() {
  return Object.entries(MVP_FEATURES).every(([feature, required]) => {
    return !required || isFeatureEnabled(feature);
  });
}

/**
 * Get missing MVP features
 */
export function getMissingMVPFeatures() {
  return Object.entries(MVP_FEATURES)
    .filter(([feature, required]) => required && !isFeatureEnabled(feature))
    .map(([feature]) => feature);
}

/**
 * Feature flag React hook helper
 */
export function useFeature(featureName) {
  if (typeof window !== 'undefined') {
    return isFeatureEnabled(featureName);
  }
  return false;
}

/**
 * Export feature utilities
 */
export default {
  FEATURES,
  isFeatureEnabled,
  areAllFeaturesEnabled,
  isAnyFeatureEnabled,
  getFeaturesByDomain,
  isMVPReady,
  getMissingMVPFeatures,
  useFeature,
};