// Phase 4: Data Persistence E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 4: Data Persistence', () => {
  test.beforeEach(async ({ page, context }) => {
    // Clear localStorage before each test
    await context.clearCookies();
    await page.goto('/');
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should save cards to localStorage', async ({ page }) => {
    // Add a new card
    await page.fill('#chineseText', '测试');
    await page.fill('#englishText', 'Test');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    
    // Wait for card to be added
    await page.waitForTimeout(500);
    
    // Check localStorage
    const storedCards = await page.evaluate(() => {
      return localStorage.getItem('flashcards');
    });
    
    expect(storedCards).toBeTruthy();
    
    const cards = JSON.parse(storedCards);
    expect(cards.length).toBeGreaterThan(0);
    
    // Should contain our test card
    const testCard = cards.find(c => c.chinese === '测试');
    expect(testCard).toBeTruthy();
    expect(testCard.english).toBe('Test');
  });

  test('should load saved cards on app startup', async ({ page, context }) => {
    // First, add a card
    await page.fill('#chineseText', '持久化测试');
    await page.fill('#englishText', 'Persistence Test');
    await page.selectOption('#cardCategory', 'basics');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Reload the page
    await page.reload();
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
    
    // Check that card still exists
    const chineseText = page.locator('.chinese-text');
    const textContent = await chineseText.first().textContent();
    
    // Should see either the default card or our new card
    expect(textContent).toBeTruthy();
    
    // Verify localStorage still has the card
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const testCard = storedCards.find(c => c.chinese === '持久化测试');
    expect(testCard).toBeTruthy();
  });

  test('should persist cards after page refresh', async ({ page }) => {
    // Get initial card count (from default cards)
    const initialCount = await page.evaluate(() => {
      const stored = localStorage.getItem('flashcards');
      return stored ? JSON.parse(stored).length : 0;
    });
    
    expect(initialCount).toBeGreaterThan(0);
    
    // Refresh page
    await page.reload();
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
    
    // Count should be the same
    const afterRefreshCount = await page.evaluate(() => {
      const stored = localStorage.getItem('flashcards');
      return stored ? JSON.parse(stored).length : 0;
    });
    
    expect(afterRefreshCount).toBe(initialCount);
  });

  test('should load default cards if localStorage is empty', async ({ page, context }) => {
    // Clear localStorage completely
    await page.evaluate(() => {
      localStorage.removeItem('flashcards');
    });
    
    // Reload page
    await page.reload();
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
    
    // Should have default cards
    const cardCount = await page.evaluate(() => {
      const stored = localStorage.getItem('flashcards');
      return stored ? JSON.parse(stored).length : 0;
    });
    
    expect(cardCount).toBeGreaterThan(0);
  });

  test('should persist card data structure correctly', async ({ page }) => {
    // Add a card with all fields
    await page.fill('#chineseText', '完整测试');
    await page.fill('#englishText', 'Complete Test');
    await page.selectOption('#cardCategory', 'food');
    await page.fill('#cardColor', '#ff5733');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Check localStorage structure
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const testCard = storedCards.find(c => c.chinese === '完整测试');
    expect(testCard).toBeTruthy();
    expect(testCard).toHaveProperty('id');
    expect(testCard).toHaveProperty('chinese', '完整测试');
    expect(testCard).toHaveProperty('english', 'Complete Test');
    expect(testCard).toHaveProperty('category', 'food');
    expect(testCard).toHaveProperty('color', '#ff5733');
  });
});
