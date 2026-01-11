// Phase 9: Final Polish & Testing E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 9: Final Polish & Testing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should have smooth animations throughout', async ({ page }) => {
    const card = page.locator('.flashcard').first();
    
    // Check transition properties
    const hasTransition = await card.evaluate(el => {
      const computed = window.getComputedStyle(el);
      return computed.transition !== 'none' && computed.transition !== '';
    });
    
    expect(hasTransition).toBeTruthy();
  });

  test('should have proper spacing and layout', async ({ page }) => {
    // Check main sections have proper spacing
    const header = page.locator('header');
    const cardArea = page.locator('.card-area');
    const controls = page.locator('.controls');
    
    await expect(header).toBeVisible();
    await expect(cardArea).toBeVisible();
    await expect(controls).toBeVisible();
    
    // Check spacing between elements
    const headerBox = await header.boundingBox();
    const cardAreaBox = await cardArea.boundingBox();
    
    if (headerBox && cardAreaBox) {
      const spacing = cardAreaBox.y - (headerBox.y + headerBox.height);
      expect(spacing).toBeGreaterThan(0);
    }
  });

  test('should work correctly on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check all main elements are visible
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('.card-area')).toBeVisible();
    await expect(page.locator('.controls')).toBeVisible();
    
    // Check no horizontal overflow
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const clientWidth = await page.evaluate(() => document.body.clientWidth);
    
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 20); // Small tolerance
  });

  test('should work correctly on tablet viewport', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('.card-area')).toBeVisible();
    await expect(page.locator('.controls')).toBeVisible();
    
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const clientWidth = await page.evaluate(() => document.body.clientWidth);
    
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 20);
  });

  test('should work correctly on desktop viewport', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('.card-area')).toBeVisible();
    await expect(page.locator('.controls')).toBeVisible();
    
    // Elements should be properly centered/aligned
    const cardArea = page.locator('.card-area');
    const cardAreaBox = await cardArea.boundingBox();
    
    expect(cardAreaBox).toBeTruthy();
  });

  test('should have no console errors on load', async ({ page }) => {
    const errors = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.waitForLoadState('networkidle');
    
    // Filter out non-critical errors
    const criticalErrors = errors.filter(e => 
      !e.includes('favicon') && 
      !e.includes('404') &&
      !e.includes('Failed to load resource')
    );
    
    expect(criticalErrors).toHaveLength(0);
  });

  test('should have stable performance', async ({ page }) => {
    // Test that page loads within reasonable time
    const startTime = Date.now();
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('should have clean UI without clutter', async ({ page }) => {
    // Check that main sections are clearly defined
    const sections = ['header', '.card-area', '.controls'];
    
    for (const selector of sections) {
      const element = page.locator(selector);
      await expect(element).toBeVisible();
      
      // Should not have excessive elements
      const children = await element.locator('*').count();
      expect(children).toBeLessThan(50); // Reasonable limit
    }
  });

  test('should have proper button states and interactions', async ({ page }) => {
    // Test button hover states
    const flipBtn = page.locator('#flipBtn');
    
    // Button should be visible and enabled
    await expect(flipBtn).toBeVisible();
    await expect(flipBtn).toBeEnabled();
    
    // Test click interaction
    await flipBtn.click();
    await page.waitForTimeout(300);
    
    // Button should still be functional
    await expect(flipBtn).toBeEnabled();
  });

  test('should handle navigation between cards smoothly', async ({ page }) => {
    // Get initial card counter
    const initialCounter = await page.locator('#cardCounter').textContent();
    
    // Click next button
    const nextBtn = page.locator('#nextCard');
    if (await nextBtn.isEnabled()) {
      await nextBtn.click();
      await page.waitForTimeout(300);
      
      // Counter should update
      const newCounter = await page.locator('#cardCounter').textContent();
      expect(newCounter).not.toBe(initialCounter);
    }
  });

  test('should maintain state during interactions', async ({ page }) => {
    // Add a card
    await page.fill('#chineseText', '状态测试');
    await page.fill('#englishText', 'State Test');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Flip card
    await page.click('#flipBtn');
    await page.waitForTimeout(700);
    
    // Navigate
    const nextBtn = page.locator('#nextCard');
    if (await nextBtn.isEnabled()) {
      await nextBtn.click();
      await page.waitForTimeout(300);
    }
    
    // State should be maintained
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    expect(storedCards.length).toBeGreaterThan(0);
  });
});
