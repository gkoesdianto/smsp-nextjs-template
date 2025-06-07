import { Page, expect } from '@playwright/test';

/**
 * Common test utilities for Playwright E2E tests
 */

export interface TestIds {
  [key: string]: string;
}

/**
 * Wait for the page to be fully loaded including all resources
 */
export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForLoadState('domcontentloaded');
}

/**
 * Check if an element is visible and enabled
 */
export async function isElementReady(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeVisible();
  await expect(element).toBeEnabled();
  return element;
}

/**
 * Take a screenshot with consistent settings for visual regression
 */
export async function takeScreenshot(page: Page, name: string) {
  // Wait for animations to complete
  await page.waitForTimeout(500);
  
  // Ensure fonts are loaded
  await page.evaluate(() => document.fonts.ready);
  
  // Hide dynamic content that changes between tests
  await page.addStyleTag({
    content: `
      /* Hide cursors and selections */
      * { cursor: none !important; }
      ::selection { background: transparent !important; }
      
      /* Disable animations */
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `,
  });
  
  return await page.screenshot({
    fullPage: true,
    animations: 'disabled',
  });
}

/**
 * Accessibility check using Playwright's built-in accessibility testing
 */
export async function checkAccessibility(page: Page, options?: {
  skipFailures?: boolean;
  axeOptions?: any;
}) {
  // Basic accessibility checks
  const violations: string[] = [];
  
  // Check for missing alt text on images
  const imagesWithoutAlt = await page.$$eval('img:not([alt])', imgs => imgs.length);
  if (imagesWithoutAlt > 0) {
    violations.push(`Found ${imagesWithoutAlt} images without alt text`);
  }
  
  // Check for missing labels on form elements
  const inputsWithoutLabel = await page.$$eval(
    'input:not([aria-label]):not([aria-labelledby]):not([type="hidden"]):not([type="submit"]):not([type="button"])',
    inputs => inputs.filter(input => {
      const id = input.id;
      if (!id) return true;
      return !document.querySelector(`label[for="${id}"]`);
    }).length
  );
  
  if (inputsWithoutLabel > 0) {
    violations.push(`Found ${inputsWithoutLabel} form inputs without labels`);
  }
  
  // Check for heading hierarchy
  const headingLevels = await page.$$eval('h1, h2, h3, h4, h5, h6', headings => 
    headings.map(h => parseInt(h.tagName[1]))
  );
  
  let lastLevel = 0;
  for (const level of headingLevels) {
    if (level > lastLevel + 1) {
      violations.push(`Heading hierarchy issue: Found h${level} after h${lastLevel}`);
      break;
    }
    lastLevel = level;
  }
  
  if (violations.length > 0 && !options?.skipFailures) {
    throw new Error(`Accessibility violations found:\n${violations.join('\n')}`);
  }
  
  return violations;
}

/**
 * Mock API responses for consistent testing
 */
export async function mockAPIResponse(page: Page, url: string, response: any) {
  await page.route(url, async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Get performance metrics from the page
 */
export async function getPerformanceMetrics(page: Page) {
  const metrics = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const paint = performance.getEntriesByType('paint');
    
    return {
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
      loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
      firstPaint: paint.find(p => p.name === 'first-paint')?.startTime || 0,
      firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0,
    };
  });
  
  return metrics;
}

/**
 * Test data-testid attribute helper
 */
export function testId(id: string): string {
  return `[data-testid="${id}"]`;
}

/**
 * Common test data for E2E tests - Indonesian content
 */
export const TEST_DATA = {
  products: [
    {
      id: '1',
      name: 'Baja H-Beam 100',
      category: 'Baja Struktural',
      price: 'Rp 12.500.000',
      specs: 'H100 x 100 x 6 x 8 mm',
      description: 'Baja profil H berkualitas tinggi untuk konstruksi',
    },
    {
      id: '2',
      name: 'Plat Baja SS400',
      category: 'Plat Baja',
      price: 'Rp 8.750.000',
      specs: '10mm x 1500mm x 6000mm',
      description: 'Plat baja karbon rendah untuk aplikasi umum',
    },
    {
      id: '3',
      name: 'Pipa Baja Seamless',
      category: 'Pipa Baja',
      price: 'Rp 4.250.000',
      specs: 'Ø 6" SCH 40',
      description: 'Pipa baja tanpa sambungan untuk tekanan tinggi',
    },
    {
      id: '4',
      name: 'Besi Beton Ulir SNI',
      category: 'Besi Beton',
      price: 'Rp 125.000',
      specs: 'D16 x 12m',
      description: 'Besi beton ulir standar SNI untuk konstruksi',
    },
  ],
  categories: [
    { id: '1', name: 'Baja Struktural', slug: 'baja-struktural' },
    { id: '2', name: 'Plat Baja', slug: 'plat-baja' },
    { id: '3', name: 'Pipa Baja', slug: 'pipa-baja' },
    { id: '4', name: 'Besi Beton', slug: 'besi-beton' },
    { id: '5', name: 'Kawat Las', slug: 'kawat-las' },
    { id: '6', name: 'Baja Profil', slug: 'baja-profil' },
  ],
  company: {
    name: 'SMS Perkasa',
    tagline: 'Solusi Terpercaya untuk Kebutuhan Baja Anda',
    address: 'Jl. Industri No. 123, Cikarang, Bekasi 17530',
    phone: '+62 21 8900 1234',
    whatsapp: '+62 812 3456 7890',
    email: 'sales@smsperkasa.co.id',
  },
  certifications: [
    'ISO 9001:2015',
    'SNI 07-2054-2006',
    'JIS G3101',
    'ASTM A36',
  ],
};