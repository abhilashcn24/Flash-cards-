// Phase 1: Project Setup and Static Pages E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 1: Basic Structure and Layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the page without errors', async ({ page }) => {
    // Check that page loads successfully
    await expect(page).toHaveTitle(/Chinese-English Flashcard App/);
    
    // Check for console errors
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.waitForLoadState('networkidle');
    
    // Assert no critical errors (warnings are OK)
    const criticalErrors = errors.filter(e => 
      !e.includes('favicon') && 
      !e.includes('404')
    );
    expect(criticalErrors).toHaveLength(0);
  });

  test('should have all required file structure elements loaded', async ({ page }) => {
    // Check CSS is loaded
    const cssLoaded = await page.evaluate(() => {
      return document.querySelector('link[href*="style.css"]') !== null;
    });
    expect(cssLoaded).toBeTruthy();

    // Check JS is loaded
    const jsLoaded = await page.evaluate(() => {
      return document.querySelector('script[src*="script.js"]') !== null;
    });
    expect(jsLoaded).toBeTruthy();
  });

  test('should display header section', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
    
    await expect(header.locator('h1')).toContainText('Chinese-English Flashcards');
    await expect(header.locator('.subtitle')).toBeVisible();
  });

  test('should display card area section', async ({ page }) => {
    const cardArea = page.locator('.card-area');
    await expect(cardArea).toBeVisible();
    
    // Card container should be visible
    const container = page.locator('.flashcard-container, #flashcardContainer');
    await expect(container).toBeVisible();
  });

  test('should display controls section', async ({ page }) => {
    const controls = page.locator('.controls');
    await expect(controls).toBeVisible();
    
    // Check for control buttons
    await expect(page.locator('#flipBtn')).toBeVisible();
    await expect(page.locator('#addCardBtn')).toBeVisible();
    await expect(page.locator('#showAllBtn')).toBeVisible();
  });

  test('should have flashcard with Chinese front and English back structure', async ({ page }) => {
    // Wait for card to render
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
    
    // Check for card front (should be visible by default)
    const cardFront = page.locator('.card-front').first();
    await expect(cardFront).toBeVisible();
    
    // Check for Chinese text
    const chineseText = page.locator('.chinese-text').first();
    await expect(chineseText).toBeVisible();
    
    // Card back should exist in DOM but not be visible (rotated)
    const cardBack = page.locator('.card-back').first();
    const backExists = await cardBack.count() > 0;
    expect(backExists).toBeTruthy();
  });

  test('should have basic page sections in correct order', async ({ page }) => {
    // Check DOM structure order
    const header = await page.locator('header').boundingBox();
    const cardArea = await page.locator('.card-area').boundingBox();
    const controls = await page.locator('.controls').boundingBox();
    
    expect(header).toBeTruthy();
    expect(cardArea).toBeTruthy();
    expect(controls).toBeTruthy();
    
    // Header should be above card area
    expect(header.y).toBeLessThan(cardArea.y);
    // Card area should be above controls
    expect(cardArea.y).toBeLessThan(controls.y);
  });
});
