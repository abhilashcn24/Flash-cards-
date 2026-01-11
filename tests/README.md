# E2E Tests for Chinese-English Flashcard App

This directory contains end-to-end (E2E) tests using Playwright, covering all 9 phases of the application.

## Test Files

- `01-phase1-basic-structure.spec.js` - Tests for Phase 1: Basic page structure and layout
- `02-phase2-card-interaction.spec.js` - Tests for Phase 2: Card flip animation and interactions
- `03-phase3-ui-theme.spec.js` - Tests for Phase 3: UI design, glassmorphism, themes, responsive
- `04-phase4-persistence.spec.js` - Tests for Phase 4: LocalStorage persistence
- `05-phase5-card-management.spec.js` - Tests for Phase 5: Add, Edit, Delete cards
- `06-phase6-customization.spec.js` - Tests for Phase 6: Color customization
- `07-phase7-audio.spec.js` - Tests for Phase 7: Audio support
- `08-phase8-categories.spec.js` - Tests for Phase 8: Categories and organization
- `09-phase9-polish.spec.js` - Tests for Phase 9: Final polish, responsive, performance

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test tests/01-phase1-basic-structure.spec.js
```

### Run tests for specific phase
```bash
npx playwright test tests/0X-phaseX-*.spec.js
```

### View test report
```bash
npm run test:report
```

## Test Coverage

### Phase 1 Tests (6 tests)
- ✅ Page loads without errors
- ✅ File structure elements loaded
- ✅ Header section displayed
- ✅ Card area section displayed
- ✅ Controls section displayed
- ✅ Flashcard structure (Chinese front, English back)

### Phase 2 Tests (5 tests)
- ✅ Click-to-flip animation
- ✅ Flip button functionality
- ✅ Prevent rapid click glitches
- ✅ Smooth 3D animation
- ✅ Flip back functionality

### Phase 3 Tests (6 tests)
- ✅ Glassmorphism design applied
- ✅ Responsive layout (mobile)
- ✅ Responsive layout (tablet)
- ✅ Dark/Light mode toggle
- ✅ Theme persistence
- ✅ Smooth transitions

### Phase 4 Tests (5 tests)
- ✅ Save cards to LocalStorage
- ✅ Load saved cards on startup
- ✅ Persist cards after refresh
- ✅ Load default cards if empty
- ✅ Persist data structure correctly

### Phase 5 Tests (7 tests)
- ✅ Add new card
- ✅ Form validation
- ✅ Delete card
- ✅ Edit card
- ✅ Navigate to new card
- ✅ Clear form after adding
- ✅ Show/hide buttons based on count

### Phase 6 Tests (6 tests)
- ✅ Set per-card color
- ✅ Apply global color
- ✅ Display custom background color
- ✅ Color picker inputs
- ✅ Persist colors after reload

### Phase 7 Tests (6 tests)
- ✅ Audio file input
- ✅ Audio button display
- ✅ File upload handling
- ✅ Save audio data
- ✅ Audio button styling

### Phase 8 Tests (6 tests)
- ✅ Category selector
- ✅ Save category
- ✅ Display category labels
- ✅ Correct category labels
- ✅ Default cards with categories
- ✅ Organize by category

### Phase 9 Tests (10 tests)
- ✅ Smooth animations
- ✅ Proper spacing
- ✅ Mobile viewport
- ✅ Tablet viewport
- ✅ Desktop viewport
- ✅ No console errors
- ✅ Stable performance
- ✅ Clean UI
- ✅ Button interactions
- ✅ State management

**Total: ~57 E2E tests covering all features**

## Prerequisites

1. Node.js installed
2. Playwright browsers installed: `npx playwright install`
3. Local server running on port 8000 (Playwright config will start it automatically)

## Notes

- Tests require the application to be accessible at `http://localhost:8000`
- The webServer configuration in `playwright.config.js` automatically starts a Python HTTP server
- Tests use localStorage, so each test isolates data when possible
- Some tests may require actual audio files for complete coverage (currently tests structure)
