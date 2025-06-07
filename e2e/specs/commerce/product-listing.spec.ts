import { test, expect } from '@playwright/test';
import { waitForPageLoad, checkAccessibility, TEST_DATA, testId } from '../../helpers/test-helpers';

test.describe('Product Listing Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a product category
    await page.goto('/products/baja-struktural');
    await waitForPageLoad(page);
  });

  test('should display category breadcrumb navigation', async ({ page }) => {
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).toBeVisible();
    
    // Should have correct breadcrumb items
    await expect(breadcrumb.locator('a')).toContainText(['Beranda', 'Produk']);
    await expect(breadcrumb.locator('[aria-current="page"]')).toContainText('Baja Struktural');
  });

  test('should display product grid with cards', async ({ page }) => {
    const productGrid = page.locator(testId('product-grid'));
    await expect(productGrid).toBeVisible();
    
    // Should have product cards
    const productCards = productGrid.locator(testId('product-card'));
    const cardCount = await productCards.count();
    expect(cardCount).toBeGreaterThan(0);
    
    // Verify product card structure
    const firstCard = productCards.nth(0);
    await expect(firstCard.locator('img')).toBeVisible();
    await expect(firstCard.locator(testId('product-name'))).toBeVisible();
    await expect(firstCard.locator(testId('product-price'))).toBeVisible();
    await expect(firstCard.locator(testId('product-specs'))).toBeVisible();
    
    // Should have action buttons
    await expect(firstCard.locator('button').filter({ hasText: /Lihat Detail|View Details/i })).toBeVisible();
    await expect(firstCard.locator('button').filter({ hasText: /Minta Penawaran|Request Quote/i })).toBeVisible();
  });

  test('should have working filters', async ({ page }) => {
    const filterPanel = page.locator(testId('filter-panel'));
    await expect(filterPanel).toBeVisible();
    
    // Price range filter
    const priceFilter = filterPanel.locator(testId('price-filter'));
    await expect(priceFilter).toBeVisible();
    await expect(priceFilter.locator('input[type="range"]')).toHaveCount(2); // Min and max
    
    // Size/specification filter
    const specFilter = filterPanel.locator(testId('spec-filter'));
    await expect(specFilter).toBeVisible();
    
    // Apply a filter
    const firstCheckbox = specFilter.locator('input[type="checkbox"]').first();
    await firstCheckbox.check();
    
    // Wait for products to update
    await page.waitForResponse(response => 
      response.url().includes('/api/products') && response.status() === 200
    );
    
    // Verify URL updated with filter
    expect(page.url()).toContain('filter=');
  });

  test('should have working sort functionality', async ({ page }) => {
    const sortDropdown = page.locator(testId('sort-dropdown'));
    await expect(sortDropdown).toBeVisible();
    
    // Click to open dropdown
    await sortDropdown.click();
    
    // Select price low to high
    const sortOption = page.locator('button[role="option"]').filter({ hasText: /Harga Terendah|Price: Low to High/i });
    await sortOption.click();
    
    // Wait for products to re-sort
    await page.waitForResponse(response => 
      response.url().includes('/api/products') && response.status() === 200
    );
    
    // Verify URL updated with sort parameter
    expect(page.url()).toContain('sort=price-asc');
    
    // Verify products are sorted correctly
    const prices = await page.locator(testId('product-price')).allTextContents();
    const numericPrices = prices.map(price => 
      parseInt(price.replace(/[^\d]/g, ''))
    );
    
    // Check if sorted in ascending order
    for (let i = 1; i < numericPrices.length; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i - 1]);
    }
  });

  test('should have working pagination', async ({ page }) => {
    const pagination = page.locator(testId('pagination'));
    await expect(pagination).toBeVisible();
    
    // Should show page info
    await expect(pagination.locator(testId('page-info'))).toContainText(/Halaman \d+ dari \d+/);
    
    // Next button should be enabled if there are more pages
    const nextButton = pagination.locator('button[aria-label="Next page"]');
    const isLastPage = await nextButton.isDisabled();
    
    if (!isLastPage) {
      // Click next page
      await nextButton.click();
      
      // Wait for new products to load
      await page.waitForResponse(response => 
        response.url().includes('/api/products') && response.status() === 200
      );
      
      // URL should update with page parameter
      expect(page.url()).toContain('page=2');
      
      // Previous button should now be enabled
      const prevButton = pagination.locator('button[aria-label="Previous page"]');
      await expect(prevButton).toBeEnabled();
    }
  });

  test('should show loading state while fetching products', async ({ page }) => {
    // Intercept API call to delay response
    await page.route('**/api/products**', async route => {
      await page.waitForTimeout(1000); // Delay 1 second
      await route.continue();
    });
    
    // Trigger a filter change to cause loading
    const filterCheckbox = page.locator(testId('spec-filter')).locator('input[type="checkbox"]').first();
    await filterCheckbox.check();
    
    // Loading skeleton should appear
    const loadingSkeleton = page.locator(testId('product-skeleton'));
    await expect(loadingSkeleton).toBeVisible();
    
    // Wait for products to load
    await waitForPageLoad(page);
    
    // Loading skeleton should disappear
    await expect(loadingSkeleton).not.toBeVisible();
  });

  test('should handle empty search results gracefully', async ({ page }) => {
    // Apply filters that return no results
    await page.goto('/products/baja-struktural?search=xyz123nonexistent');
    await waitForPageLoad(page);
    
    // Should show empty state
    const emptyState = page.locator(testId('empty-state'));
    await expect(emptyState).toBeVisible();
    await expect(emptyState).toContainText(/Tidak ada produk|No products found/i);
    
    // Should show suggestion to clear filters
    const clearFiltersButton = emptyState.locator('button').filter({ hasText: /Hapus Filter|Clear Filters/i });
    await expect(clearFiltersButton).toBeVisible();
    
    // Click clear filters
    await clearFiltersButton.click();
    
    // Should redirect to unfiltered view
    expect(page.url()).not.toContain('search=');
  });

  test('should navigate to product detail on card click', async ({ page }) => {
    const firstProduct = page.locator(testId('product-card')).first();
    const productName = await firstProduct.locator(testId('product-name')).textContent();
    
    // Click product card
    await firstProduct.click();
    
    // Should navigate to product detail page
    await page.waitForURL(/\/products\/[^\/]+\/[^\/]+$/);
    
    // Product name should be visible on detail page
    await expect(page.locator('h1')).toContainText(productName!);
  });

  test('should pass accessibility checks', async ({ page }) => {
    const violations = await checkAccessibility(page);
    expect(violations).toHaveLength(0);
  });

  test('should be responsive on mobile', async ({ page, isMobile }) => {
    if (!isMobile) {
      await page.setViewportSize({ width: 375, height: 667 });
    }
    
    // Filter panel should be hidden by default on mobile
    const filterPanel = page.locator(testId('filter-panel'));
    await expect(filterPanel).toBeHidden();
    
    // Filter toggle button should be visible
    const filterToggle = page.locator(testId('filter-toggle-mobile'));
    await expect(filterToggle).toBeVisible();
    
    // Click filter toggle
    await filterToggle.click();
    
    // Filter panel should slide in
    await expect(filterPanel).toBeVisible();
    
    // Product grid should adjust to single column
    const productGrid = page.locator(testId('product-grid'));
    const gridStyle = await productGrid.evaluate(el => 
      window.getComputedStyle(el).gridTemplateColumns
    );
    expect(gridStyle).toContain('1fr');
  });
});