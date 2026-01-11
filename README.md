# 📘 Chinese-English Flashcard Web Application

A beautiful, interactive flashcard application for learning Chinese vocabulary. Built with vanilla HTML, CSS, and JavaScript, featuring a modern glassmorphism UI design.

![Flashcard App](https://img.shields.io/badge/Status-Complete-success)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

### Core Features
- **3D Flip Animation**: Smooth card flip with CSS 3D transforms
- **Interactive Cards**: Click anywhere on the card or use the Flip button
- **Card Management**: Add, edit, and delete cards with ease
- **Categories**: Organize cards by Greetings, Food Items, and Basic Words
- **Audio Support**: Upload and play audio pronunciation for each card
- **Color Customization**: Per-card colors and global theme color
- **Dark/Light Mode**: Toggle between themes with persistence
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **LocalStorage**: All data persists in browser storage

### UI/UX Features
- **Glassmorphism Design**: Modern frosted glass effect
- **Smooth Animations**: Polished transitions throughout
- **Minimalist Design**: Clean, uncluttered interface
- **Accessibility**: Keyboard-friendly and screen reader support

---

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build tools required!

### Installation

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd flashcard-app
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Then navigate to `http://localhost:8000` in your browser

3. **Start learning!**
   - The app comes with 9 default cards
   - Click on cards to flip them
   - Add your own cards using the form

---

## 📁 Project Structure

```
flashcard-app/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styling (Glassmorphism, themes, responsive)
├── js/
│   └── script.js      # Application logic and functionality
├── audio/             # Audio files directory (for uploaded audio)
├── assets/            # Assets directory
├── specification.md   # Detailed specification document
├── TODO.md           # Development phases and checklist
└── README.md         # This file
```

---

## 📖 How to Use

### Basic Usage

1. **Viewing Cards**
   - Cards display Chinese text on the front
   - English translation appears on the back
   - Click anywhere on the card or use the "Flip" button to flip

2. **Navigation**
   - Use "Previous" and "Next" buttons to navigate between cards
   - Card counter shows current position (e.g., "3 / 9")

3. **Adding Cards**
   - Click "Add Card" button or scroll to the form
   - Fill in:
     - **Category**: Choose from Greetings, Food Items, or Basic Words
     - **Chinese**: Enter the Chinese text
     - **English**: Enter the English translation
     - **Card Color**: Pick a color for the card (optional)
     - **Audio File**: Upload an audio file for pronunciation (optional)
   - Click "Add Card" to save

4. **Editing Cards**
   - Navigate to the card you want to edit
   - Click "Edit Card" button
   - Enter new Chinese and English text
   - Changes are saved automatically

5. **Deleting Cards**
   - Navigate to the card you want to delete
   - Click "Delete Card" button
   - Confirm deletion

6. **Color Customization**
   - **Per-card color**: Set when adding/editing a card
   - **Global color**: Use the color picker in controls and click "Apply to All"

7. **Theme Toggle**
   - Click the moon/sun icon in the top right
   - Toggle between dark and light themes
   - Preference is saved automatically

8. **Audio Playback**
   - Cards with audio show a 🔊 button
   - Click the button to play pronunciation
   - Upload audio files (MP3, WAV, etc.) when adding cards

---

## 🎨 Customization Guide

### Changing Default Colors

Edit `css/style.css`:

```css
:root {
    --primary-gradient-start: #667eea;  /* Change these */
    --primary-gradient-end: #764ba2;    /* To your colors */
}
```

### Adding New Categories

Edit `js/script.js`:

1. Update the category select in HTML:
   ```html
   <option value="your-category">Your Category</option>
   ```

2. Add to categoryLabels object:
   ```javascript
   const categoryLabels = {
       greetings: 'Greetings',
       food: 'Food',
       basics: 'Basics',
       'your-category': 'Your Category'  // Add here
   };
   ```

### Modifying Default Cards

Edit the `addDefaultCards()` function in `js/script.js`:

```javascript
const defaultCards = [
    { 
        id: Date.now() + 1, 
        category: 'greetings', 
        chinese: '你好', 
        english: 'Hello', 
        color: '#667eea', 
        audio: null 
    },
    // Add more cards here
];
```

---

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern features (Grid, Flexbox, 3D Transforms, Custom Properties)
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **LocalStorage API**: Client-side data persistence
- **HTML5 Audio API**: Audio playback

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Features Implementation
- **3D Flip**: CSS `transform: rotateY()` with `transform-style: preserve-3d`
- **Glassmorphism**: `backdrop-filter: blur()` with semi-transparent backgrounds
- **Responsive**: CSS Media Queries for mobile, tablet, desktop
- **Theme System**: CSS Custom Properties with class toggling
- **Data Persistence**: JSON serialization in LocalStorage
- **Audio Storage**: Base64 encoding in LocalStorage (for small files)

---

## 📝 Development Phases

The project was built in 9 phases:

1. ✅ **Phase 1**: Project Setup and Static Pages
2. ✅ **Phase 2**: Card Interaction & Animation
3. ✅ **Phase 3**: UI & Theme System
4. ✅ **Phase 4**: Data Persistence
5. ✅ **Phase 5**: Card Management
6. ✅ **Phase 6**: Customization
7. ✅ **Phase 7**: Audio Support
8. ✅ **Phase 8**: Content & Categories
9. ✅ **Phase 9**: Final Polish & Testing

See `TODO.md` for detailed acceptance criteria for each phase.

---

## 🐛 Troubleshooting

### Cards not saving?
- Ensure your browser allows LocalStorage (not in private/incognito mode)
- Check browser console for errors (F12)

### Audio not playing?
- Check browser audio permissions
- Ensure audio files are supported formats (MP3, WAV, OGG)
- Large audio files may cause performance issues (use compressed formats)

### Layout looks broken?
- Clear browser cache (Ctrl+Shift+Delete / Cmd+Shift+Delete)
- Check browser console for CSS loading errors
- Ensure all files are in correct directories

### Dark mode not working?
- Check if theme preference is saved in LocalStorage
- Clear LocalStorage and reload if needed
- Check browser console for JavaScript errors

---

## 📚 Learning Resources

### For Users
- Start with default cards to get familiar
- Add cards for words you're learning
- Use audio pronunciation for better learning
- Review cards regularly for retention

### For Developers
- Code is well-commented
- Functions are modular and reusable
- Easy to extend with new features
- No external dependencies

---

## 🎯 Future Enhancements (Optional)

These features are not included but could be added:
- Search/filter cards
- Import/Export cards (JSON, CSV)
- Progress tracking and statistics
- Spaced repetition algorithm
- Card sharing between devices
- Multi-language support

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👤 Author

Built following the specification in `specification.md`.

---

## 🙏 Acknowledgments

- Design inspiration from modern glassmorphism UI trends
- Chinese vocabulary from beginner learning resources
- Built with vanilla web technologies (no frameworks!)

---

## 🧪 Testing

This project includes comprehensive E2E (End-to-End) tests using Playwright, covering all 9 phases of development.

### Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests with browser visible
npm run test:headed

# Run specific test file
npx playwright test tests/01-phase1-basic-structure.spec.js

# View test report
npm run test:report
```

### Test Coverage

- **Phase 1**: Basic structure and layout (7 tests) ✅
- **Phase 2**: Card interaction and animation (5 tests)
- **Phase 3**: UI and theme system (6 tests)
- **Phase 4**: Data persistence (5 tests)
- **Phase 5**: Card management (7 tests)
- **Phase 6**: Color customization (6 tests)
- **Phase 7**: Audio support (6 tests)
- **Phase 8**: Categories (6 tests)
- **Phase 9**: Final polish (10 tests)

**Total: ~57 E2E tests**

See `tests/README.md` for detailed test documentation and `TEST_SUMMARY.md` for test results.

### Prerequisites for Testing

1. Node.js installed
2. Playwright browsers: `npx playwright install`
3. Tests automatically start a local server on port 8000

---

## 📞 Support

For issues, questions, or contributions:
1. Check the troubleshooting section
2. Review the code comments
3. Check browser console for errors
4. Refer to `specification.md` for detailed requirements

---

**Happy Learning! 🎓 学习愉快!**

---

*Last updated: January 2026*
