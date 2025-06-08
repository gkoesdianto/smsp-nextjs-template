import { defineConfig, devices } from '@playwright/test';
import baseConfig from './playwright.config';

/**
 * Configuration for visual regression testing with Playwright
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  ...baseConfig,
  
  testDir: './e2e/visual',
  
  /* Visual regression specific settings */
  use: {
    ...baseConfig.use,
    
    /* Visual regression configuration */
    ignoreHTTPSErrors: true,
    
    /* Consistent viewport sizes for visual tests */
    viewport: { width: 1920, height: 1080 },
    
    /* Ensure consistent rendering */
    deviceScaleFactor: 1,
    hasTouch: false,
    isMobile: false,
    
    /* Disable animations for consistent screenshots */
    // reducedMotion: 'reduce',
    // forcedColors: 'none',
    
    /* Screenshot configuration */
    screenshot: {
      mode: 'only-on-failure',
      fullPage: true,
    },
  },

  /* Configure projects for visual regression testing */
  projects: [
    {
      name: 'visual-desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'visual-tablet',
      use: {
        ...devices['iPad Pro'],
        viewport: { width: 768, height: 1024 },
      },
    },
    {
      name: 'visual-mobile',
      use: {
        ...devices['iPhone 12'],
        viewport: { width: 375, height: 667 },
      },
    },
  ],

  /* Store visual regression baselines */
  snapshotDir: '.playwright/screenshots',
  snapshotPathTemplate: '{snapshotDir}/{testFileDir}/{testFileName}-{testName}/{projectName}/{arg}{ext}',
});