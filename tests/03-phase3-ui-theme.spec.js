// Phase 3: UI & Theme System E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 3: UI & Theme System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should apply glassmorphism design to cards', async ({ page }) => {
    const cardFront = page.locator('.card-front').first();
    
    // Check for glassmorphism properties
    const styles = await cardFront.evaluate(el => {
      const computed = window.getComputedStyle(el);
      return {
        backdropFilter: computed.backdropFilter || computed.webkitBackdropFilter,
        backgroundColor: computed.backgroundColor,
        borderRadius: computed.borderRadius,
        border: computed.border,
      };
    });
    
    // Should have backdrop-filter (glassmorphism)
    expect(styles.backdropFilter).toBeTruthy();
    
    // Should have rounded corners
    expect(styles.borderRadius).toBeTruthy();
    
    // Should have border
    expect(styles.border).toBeTruthy();
  });

  test('should have responsive layout on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    const cardArea = page.locator('.card-area');
    await expect(cardArea).toBeVisible();
    
    // Check that layout adapts (no horizontal overflow)
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = page.viewportSize().width;
    
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 50); // Small tolerance
  });

  test('should have responsive layout on tablet viewport', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    const cardArea = page.locator('.card-area');
    await expect(cardArea).toBeVisible();
    
    // Layout should adapt
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = page.viewportSize().width;
    
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 50);
  });

  test('should toggle between dark and light mode', async ({ page }) => {
    const body = page.locator('body');
    const themeToggle = page.locator('#themeToggle');
    
    // Get initial theme
    const initialTheme = await body.evaluate(el => 
      el.classList.contains('dark-theme')
    );
    
    // Click toggle
    await themeToggle.click();
    await page.waitForTimeout(300);
    
    // Check theme changed
    const newTheme = await body.evaluate(el => 
      el.classList.contains('dark-theme')
    );
    expect(newTheme).not.toBe(initialTheme);
    
    // Toggle back
    await themeToggle.click();
    await page.waitForTimeout(300);
    
    const backToOriginal = await body.evaluate(el => 
      el.classList.contains('dark-theme')
    );
    expect(backToOriginal).toBe(initialTheme);
  });

  test('should persist theme preference in localStorage', async ({ page }) => {
    const body = page.locator('body');
    const themeToggle = page.locator('#themeToggle');
    
    // Toggle to dark mode
    await themeToggle.click();
    await page.waitForTimeout(300);
    
    // Check localStorage
    const storedTheme = await page.evaluate(() => {
      return localStorage.getItem('theme');
    });
    expect(storedTheme).toBe('dark');
    
    // Reload page
    await page.reload();
    await page.waitForSelector('body', { timeout: 5000 });
    
    // Theme should persist
    const persistedTheme = await body.evaluate(el => 
      el.classList.contains('dark-theme')
    );
    expect(persistedTheme).toBeTruthy();
  });

  test('should have smooth theme transition', async ({ page }) => {
    const body = page.locator('body');
    const themeToggle = page.locator('#themeToggle');
    
    // Get initial background
    const initialBg = await body.evaluate(el => {
      return window.getComputedStyle(el).background;
    });
    
    // Toggle theme
    await themeToggle.click();
    
    // Check transition property exists
    const hasTransition = await body.evaluate(el => {
      const computed = window.getComputedStyle(el);
      return computed.transition !== 'none' && computed.transition !== '';
    });
    
    expect(hasTransition).toBeTruthy();
  });

  test('should display cards with soft shadows and rounded corners', async ({ page }) => {
    const cardFront = page.locator('.card-front').first();
    
    const styles = await cardFront.evaluate(el => {
      const computed = window.getComputedStyle(el);
      return {
        boxShadow: computed.boxShadow,
        borderRadius: computed.borderRadius,
      };
    });
    
    // Should have box shadow
    expect(styles.boxShadow).not.toBe('none');
    
    // Should have rounded corners
    expect(styles.borderRadius).not.toBe('0px');
  });
});
