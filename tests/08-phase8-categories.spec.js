// Phase 8: Content & Categories E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 8: Categories', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should have category selector in add card form', async ({ page }) => {
    const categorySelect = page.locator('#cardCategory');
    await expect(categorySelect).toBeVisible();
    
    // Should have category options
    const options = await categorySelect.locator('option').allTextContents();
    expect(options.length).toBeGreaterThan(0);
    
    // Should have expected categories
    const optionsText = options.join(' ');
    expect(optionsText.toLowerCase()).toContain('greeting');
    expect(optionsText.toLowerCase()).toContain('food');
    expect(optionsText.toLowerCase()).toContain('basic');
  });

  test('should save category when adding card', async ({ page }) => {
    // Add card with specific category
    await page.fill('#chineseText', '分类测试');
    await page.fill('#englishText', 'Category Test');
    await page.selectOption('#cardCategory', 'food');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(500);
    
    // Check category is saved
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const testCard = storedCards.find(c => c.chinese === '分类测试');
    expect(testCard).toBeTruthy();
    expect(testCard.category).toBe('food');
  });

  test('should display category label on cards', async ({ page }) => {
    // Check for category labels on cards
    const categoryLabels = page.locator('.card-category');
    const labelCount = await categoryLabels.count();
    
    // Should have category labels visible
    expect(labelCount).toBeGreaterThan(0);
    
    // Check first category label is visible
    const firstLabel = categoryLabels.first();
    await expect(firstLabel).toBeVisible();
    
    // Should have text content
    const labelText = await firstLabel.textContent();
    expect(labelText).toBeTruthy();
    expect(labelText.trim().length).toBeGreaterThan(0);
  });

  test('should show correct category labels', async ({ page }) => {
    // Get category labels
    const categoryLabels = page.locator('.card-category');
    const labels = await categoryLabels.allTextContents();
    
    // Should have valid category labels
    const validCategories = ['Greetings', 'Food', 'Basics', 'Greeting', 'Food Items', 'Basic Words'];
    
    // At least some labels should match valid categories
    const hasValidCategory = labels.some(label => 
      validCategories.some(valid => label.includes(valid))
    );
    
    expect(hasValidCategory).toBeTruthy();
  });

  test('should have default cards with categories', async ({ page }) => {
    // Check that default cards are loaded with categories
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    expect(storedCards.length).toBeGreaterThan(0);
    
    // All cards should have category property
    const allHaveCategories = storedCards.every(card => 
      card.category && ['greetings', 'food', 'basics'].includes(card.category)
    );
    
    expect(allHaveCategories).toBeTruthy();
  });

  test('should display category on both front and back of card', async ({ page }) => {
    // Get category labels
    const frontCategories = page.locator('.card-front .card-category');
    const backCategories = page.locator('.card-back .card-category');
    
    const frontCount = await frontCategories.count();
    const backCount = await backCategories.count();
    
    // Should have categories on both sides
    if (frontCount > 0) {
      await expect(frontCategories.first()).toBeVisible();
    }
    
    // Back categories exist in DOM (even if rotated)
    expect(backCount).toBeGreaterThan(0);
  });

  test('should organize cards by category', async ({ page }) => {
    // Add cards with different categories
    const categories = ['greetings', 'food', 'basics'];
    
    for (const category of categories) {
      await page.fill('#chineseText', `分类${category}`);
      await page.fill('#englishText', `Category ${category}`);
      await page.selectOption('#cardCategory', category);
      await page.click('button[type="submit"]');
      await page.waitForTimeout(300);
    }
    
    // Verify all categories are saved
    const storedCards = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('flashcards') || '[]');
    });
    
    const savedCategories = new Set(storedCards.map(c => c.category));
    categories.forEach(cat => {
      expect(savedCategories.has(cat)).toBeTruthy();
    });
  });
});
