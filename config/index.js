// Main configuration export file

export * from './constants/api.js';
export * from './constants/features.js';
export * from './constants/mvp-features.js';
export * from './constants/business.js';
export * from './constants/indonesia.js';

// Re-export existing configs
export { default as appConfig } from './app.config';
export { default as envConfig } from './env.config';

// Environment-specific feature overrides
export const getFeatureOverrides = () => {
  if (typeof process !== 'undefined' && process.env.FEATURE_OVERRIDES) {
    try {
      return JSON.parse(process.env.FEATURE_OVERRIDES);
    } catch (e) {
      console.error('Failed to parse FEATURE_OVERRIDES:', e);
      return {};
    }
  }
  return {};
};

// Merged feature flags with environment overrides
export const FEATURES = {
  ...FEATURE_FLAGS,
  ...getFeatureOverrides(),
};