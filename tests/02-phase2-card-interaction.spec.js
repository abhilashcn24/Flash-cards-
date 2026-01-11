// Phase 2: Card Interaction & Animation E2E Tests
const { test, expect } = require('@playwright/test');

test.describe('Phase 2: Card Interaction & Animation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for cards to load
    await page.waitForSelector('.flashcard, .card-front', { timeout: 5000 });
  });

  test('should flip card when clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard').first();
    
    // Initially, card should not be flipped
    const initialTransform = await flashcard.evaluate(el => {
      return window.getComputedStyle(el).transform;
    });
    
    // Click the card
    await flashcard.click();
    
    // Wait for animation
    await page.waitForTimeout(700);
    
    // Check if card has flipped class or transform
    const isFlipped = await flashcard.evaluate(el => {
      return el.classList.contains('flipped') || 
             window.getComputedStyle(el).transform !== initialTransform;
    });
    
    expect(isFlipped).toBeTruthy();
  });

  test('should flip card when Flip button is clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard').first();
    const flipBtn = page.locator('#flipBtn');
    
    // Get initial state
    const initialHasFlipped = await flashcard.evaluate(el => 
      el.classList.contains('flipped')
    );
    
    // Click Flip button
    await flipBtn.click();
    
    // Wait for animation
    await page.waitForTimeout(700);
    
    // Check if flipped state changed
    const afterClickHasFlipped = await flashcard.evaluate(el => 
      el.classList.contains('flipped')
    );
    
    expect(afterClickHasFlipped).not.toBe(initialHasFlipped);
  });

  test('should prevent rapid clicks from breaking flip state', async ({ page }) => {
    const flashcard = page.locator('.flashcard').first();
    
    // Rapidly click multiple times
    for (let i = 0; i < 5; i++) {
      await flashcard.click({ clickCount: 1, delay: 50 });
    }
    
    // Wait for all animations to complete
    await page.waitForTimeout(1000);
    
    // Card should still be functional (not broken)
    const cardExists = await flashcard.count() > 0;
    expect(cardExists).toBeTruthy();
    
    // Card should still be clickable
    await flashcard.click();
    await page.waitForTimeout(700);
    
    // Should have flipped successfully
    const isInteractive = await flashcard.isVisible();
    expect(isInteractive).toBeTruthy();
  });

  test('should show smooth 3D flip animation', async ({ page }) => {
    const flashcard = page.locator('.flashcard').first();
    
    // Get initial transform style
    const initialTransform = await flashcard.evaluate(el => {
      return window.getComputedStyle(el).transform;
    });
    
    // Start animation
    await flashcard.click();
    
    // Check during animation (after 100ms)
    await page.waitForTimeout(100);
    const midAnimationTransform = await flashcard.evaluate(el => {
      return window.getComputedStyle(el).transform;
    });
    
    // Transform should have changed (animation in progress)
    const isAnimating = midAnimationTransform !== initialTransform;
    expect(isAnimating).toBeTruthy();
    
    // Wait for animation to complete
    await page.waitForTimeout(600);
    
    // Final state should be different
    const finalTransform = await flashcard.evaluate(el => {
      return window.getComputedStyle(el).transform;
    });
    expect(finalTransform).not.toBe(initialTransform);
  });

  test('should flip back when clicked again', async ({ page }) => {
    const flashcard = page.locator('.flashcard').first();
    
    // Get initial state
    const initialFlipped = await flashcard.evaluate(el => 
      el.classList.contains('flipped')
    );
    
    // First click
    await flashcard.click();
    await page.waitForTimeout(700);
    
    const afterFirstClick = await flashcard.evaluate(el => 
      el.classList.contains('flipped')
    );
    expect(afterFirstClick).not.toBe(initialFlipped);
    
    // Second click (should flip back)
    await flashcard.click();
    await page.waitForTimeout(700);
    
    const afterSecondClick = await flashcard.evaluate(el => 
      el.classList.contains('flipped')
    );
    expect(afterSecondClick).toBe(initialFlipped); // Should be back to original
  });
});
