import { test, expect } from '@playwright/test';
import { waitForPageLoad, takeScreenshot } from '../helpers/test-helpers';

test.describe('Homepage Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageLoad(page);
    
    // Wait for web fonts to load
    await page.evaluate(() => document.fonts.ready);
    
    // Disable animations for consistent screenshots
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `,
    });
  });

  test('full page screenshot', async ({ page }) => {
    await expect(page).toHaveScreenshot('homepage-full.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('hero section screenshot', async ({ page }) => {
    const heroSection = page.locator('[data-testid="hero-section"]');
    await expect(heroSection).toHaveScreenshot('homepage-hero.png');
  });

  test('product categories section screenshot', async ({ page }) => {
    const categoriesSection = page.locator('[data-testid="categories-section"]');
    await categoriesSection.scrollIntoViewIfNeeded();
    await expect(categoriesSection).toHaveScreenshot('homepage-categories.png');
  });

  test('featured products section screenshot', async ({ page }) => {
    const featuredSection = page.locator('[data-testid="featured-products-section"]');
    await featuredSection.scrollIntoViewIfNeeded();
    await expect(featuredSection).toHaveScreenshot('homepage-featured-products.png');
  });

  test('trust section screenshot', async ({ page }) => {
    const trustSection = page.locator('[data-testid="trust-section"]');
    await trustSection.scrollIntoViewIfNeeded();
    await expect(trustSection).toHaveScreenshot('homepage-trust-section.png');
  });

  test('navigation states', async ({ page }) => {
    const nav = page.locator('nav[aria-label="Main navigation"]');
    
    // Default state
    await expect(nav).toHaveScreenshot('navigation-default.png');
    
    // Hover state on first link
    const firstLink = nav.locator('a').first();
    await firstLink.hover();
    await expect(nav).toHaveScreenshot('navigation-hover.png');
  });

  test('responsive layouts', async ({ page }) => {
    // Desktop (1920x1080) - default
    await expect(page).toHaveScreenshot('homepage-desktop.png', {
      fullPage: true,
    });
    
    // Tablet (768x1024)
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500); // Wait for layout shift
    await expect(page).toHaveScreenshot('homepage-tablet.png', {
      fullPage: true,
    });
    
    // Mobile (375x667)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500); // Wait for layout shift
    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      fullPage: true,
    });
  });

  test('dark mode visual regression', async ({ page }) => {
    // Skip if dark mode not implemented yet
    const darkModeToggle = page.locator('[data-testid="dark-mode-toggle"]');
    const toggleExists = await darkModeToggle.count() > 0;
    
    test.skip(!toggleExists, 'Dark mode not implemented yet');
    
    if (toggleExists) {
      await darkModeToggle.click();
      await page.waitForTimeout(300); // Wait for theme transition
      
      await expect(page).toHaveScreenshot('homepage-dark-mode.png', {
        fullPage: true,
      });
    }
  });

  test('loading states visual regression', async ({ page }) => {
    // Intercept API calls to simulate loading
    await page.route('**/api/**', route => {
      // Delay response by 2 seconds
      setTimeout(() => route.continue(), 2000);
    });
    
    await page.goto('/');
    
    // Capture loading state
    await expect(page).toHaveScreenshot('homepage-loading.png', {
      fullPage: true,
    });
  });

  test('error states visual regression', async ({ page }) => {
    // Intercept API calls to simulate errors
    await page.route('**/api/**', route => {
      route.fulfill({
        status: 500,
        body: 'Internal Server Error',
      });
    });
    
    await page.goto('/');
    await page.waitForTimeout(1000); // Wait for error state to render
    
    // Capture error state
    await expect(page).toHaveScreenshot('homepage-error.png', {
      fullPage: true,
    });
  });
});