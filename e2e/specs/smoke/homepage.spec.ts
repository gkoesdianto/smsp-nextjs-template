import { test, expect } from '@playwright/test';
import { waitForPageLoad, checkAccessibility, getPerformanceMetrics, TEST_DATA } from '../../helpers/test-helpers';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageLoad(page);
  });

  test('should load successfully with correct title', async ({ page }) => {
    // Verify page title
    await expect(page).toHaveTitle(/SMS Perkasa/);
    
    // Verify main heading is visible
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('should display hero section with CTA buttons', async ({ page }) => {
    // Hero section should be visible
    const heroSection = page.locator('[data-testid="hero-section"]');
    await expect(heroSection).toBeVisible();
    
    // Should have a main heading
    const heroHeading = heroSection.locator('h1');
    await expect(heroHeading).toContainText(TEST_DATA.company.tagline);
    
    // Should have CTA buttons
    const ctaButtons = heroSection.locator('button, a[role="button"]');
    await expect(ctaButtons).toHaveCount(2); // Browse Products and Contact Sales
    
    // Verify CTA buttons text
    await expect(ctaButtons.nth(0)).toContainText(/Lihat Produk|Browse Products/i);
    await expect(ctaButtons.nth(1)).toContainText(/Hubungi Kami|Contact Us/i);
  });

  test('should display product categories grid', async ({ page }) => {
    // Categories section should be visible
    const categoriesSection = page.locator('[data-testid="categories-section"]');
    await expect(categoriesSection).toBeVisible();
    
    // Should have section heading
    const sectionHeading = categoriesSection.locator('h2');
    await expect(sectionHeading).toContainText(/Kategori Produk|Product Categories/i);
    
    // Should display category cards
    const categoryCards = categoriesSection.locator('[data-testid="category-card"]');
    await expect(categoryCards).toHaveCount(TEST_DATA.categories.length);
    
    // Verify first category
    const firstCategory = categoryCards.nth(0);
    await expect(firstCategory).toContainText(TEST_DATA.categories[0].name);
  });

  test('should display featured products carousel', async ({ page }) => {
    // Featured products section should be visible
    const featuredSection = page.locator('[data-testid="featured-products-section"]');
    await expect(featuredSection).toBeVisible();
    
    // Should have section heading
    const sectionHeading = featuredSection.locator('h2');
    await expect(sectionHeading).toContainText(/Produk Unggulan|Featured Products/i);
    
    // Should display product cards
    const productCards = featuredSection.locator('[data-testid="product-card"]');
    const count = await productCards.count();
    expect(count).toBeGreaterThan(0);
    
    // Verify product card structure
    const firstProduct = productCards.nth(0);
    await expect(firstProduct.locator('[data-testid="product-name"]')).toBeVisible();
    await expect(firstProduct.locator('[data-testid="product-price"]')).toBeVisible();
    await expect(firstProduct.locator('[data-testid="product-specs"]')).toBeVisible();
  });

  test('should display company trust/credibility section', async ({ page }) => {
    // Trust section should be visible
    const trustSection = page.locator('[data-testid="trust-section"]');
    await expect(trustSection).toBeVisible();
    
    // Should have section heading
    const sectionHeading = trustSection.locator('h2');
    await expect(sectionHeading).toContainText(/Mengapa SMS Perkasa|Why Choose SMS Perkasa/i);
    
    // Should display certifications
    const certifications = trustSection.locator('[data-testid="certification-badge"]');
    await expect(certifications).toHaveCount(TEST_DATA.certifications.length);
    
    // Should display trust indicators
    const trustIndicators = trustSection.locator('[data-testid="trust-indicator"]');
    const indicatorCount = await trustIndicators.count();
    expect(indicatorCount).toBeGreaterThanOrEqual(3); // Years, Clients, Products
  });

  test('should have accessible navigation', async ({ page }) => {
    // Main navigation should be visible
    const mainNav = page.locator('nav[aria-label="Main navigation"]');
    await expect(mainNav).toBeVisible();
    
    // Should have navigation links
    const navLinks = mainNav.locator('a');
    const linkCount = await navLinks.count();
    expect(linkCount).toBeGreaterThan(4);
    
    // Key navigation items should be present
    await expect(mainNav.locator('a')).toContainText([
      /Beranda|Home/i,
      /Produk|Products/i,
      /Tentang Kami|About Us/i,
      /Hubungi Kami|Contact Us/i,
    ]);
  });

  test('should pass accessibility checks', async ({ page }) => {
    const violations = await checkAccessibility(page);
    expect(violations).toHaveLength(0);
  });

  test('should meet performance requirements', async ({ page }) => {
    const metrics = await getPerformanceMetrics(page);
    
    // First Contentful Paint should be under 2.5s
    expect(metrics.firstContentfulPaint).toBeLessThan(2500);
    
    // DOM Content Loaded should be under 3s
    expect(metrics.domContentLoaded).toBeLessThan(3000);
    
    // Full page load should be under 5s
    expect(metrics.loadComplete).toBeLessThan(5000);
  });

  test('should be responsive on mobile', async ({ page, isMobile }) => {
    if (!isMobile) {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
    }
    
    // Mobile menu button should be visible
    const mobileMenuButton = page.locator('[data-testid="mobile-menu-button"]');
    await expect(mobileMenuButton).toBeVisible();
    
    // Desktop navigation should be hidden
    const desktopNav = page.locator('nav[aria-label="Main navigation"]:not(.mobile)');
    await expect(desktopNav).toBeHidden();
    
    // Click mobile menu
    await mobileMenuButton.click();
    
    // Mobile navigation should be visible
    const mobileNav = page.locator('[data-testid="mobile-navigation"]');
    await expect(mobileNav).toBeVisible();
  });
});