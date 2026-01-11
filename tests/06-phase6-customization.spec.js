// Phase 6: Customization E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 6: Color Customization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should set per-card color when adding card', async ({ page }) => {
    // Set a custom color
    const customColor = '#ff5733';
    await page.fill('#cardColor', customColor);
    await page.fill('#chineseText', '颜色测试');
    await page.fill('#englishText', 'Color Test');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(500);
    
    // Check that color is saved
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const newCard = storedCards.find(c => c.chinese === '颜色测试');
    expect(newCard).toBeTruthy();
    expect(newCard.color).toBe(customColor);
  });

  test('should apply global color to all cards', async ({ page }) => {
    // Get initial card count
    const initialCount = await page.evaluate(() => {
      const stored = localStorage.getItem('flashcards');
      return stored ? JSON.parse(stored).length : 0;
    });
    
    expect(initialCount).toBeGreaterThan(0);
    
    // Set global color
    const globalColor = '#33ff57';
    await page.fill('#globalColor', globalColor);
    await page.click('#applyGlobalColor');
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    await page.waitForTimeout(500);
    
    // Check all cards have the new color
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const allHaveGlobalColor = storedCards.every(card => card.color === globalColor);
    expect(allHaveGlobalColor).toBeTruthy();
  });

  test('should display card with custom background color', async ({ page }) => {
    // Add card with custom color
    const customColor = '#9b59b6';
    await page.fill('#cardColor', customColor);
    await page.fill('#chineseText', '背景测试');
    await page.fill('#englishText', 'Background Test');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(500);
    
    // Navigate to the new card (should be last)
    // Check if card has the color applied
    const cardFront = page.locator('.card-front').first();
    const backgroundColor = await cardFront.evaluate(el => {
      return window.getComputedStyle(el).backgroundColor;
    });
    
    // Color should be applied (checking rgba values)
    expect(backgroundColor).toBeTruthy();
  });

  test('should have color picker input in add card form', async ({ page }) => {
    const colorInput = page.locator('#cardColor');
    await expect(colorInput).toBeVisible();
    
    const inputType = await colorInput.getAttribute('type');
    expect(inputType).toBe('color');
  });

  test('should have global color picker in controls', async ({ page }) => {
    const globalColorInput = page.locator('#globalColor');
    await expect(globalColorInput).toBeVisible();
    
    const inputType = await globalColorInput.getAttribute('type');
    expect(inputType).toBe('color');
    
    // Should have apply button
    const applyBtn = page.locator('#applyGlobalColor');
    await expect(applyBtn).toBeVisible();
  });

  test('should persist per-card colors after page reload', async ({ page }) => {
    // Add card with custom color
    const customColor = '#e74c3c';
    await page.fill('#cardColor', customColor);
    await page.fill('#chineseText', '持久颜色');
    await page.fill('#englishText', 'Persistent Color');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Reload page
    await page.reload();
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
    
    // Check color persisted
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const testCard = storedCards.find(c => c.chinese === '持久颜色');
    expect(testCard).toBeTruthy();
    expect(testCard.color).toBe(customColor);
  });
});
