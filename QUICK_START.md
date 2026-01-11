# 🚀 Quick Start Guide

## Step-by-Step Instructions to Get Started

### Step 1: Open the Application

1. **Option A: Direct File Open** (Simplest)
   - Navigate to the project folder
   - Double-click `index.html`
   - The app will open in your default browser

2. **Option B: Using a Local Server** (Recommended for development)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if installed)
   npx http-server
   
   # Then open: http://localhost:8000
   ```

### Step 2: Explore the Default Cards

- The app comes with **9 pre-loaded cards**:
  - 3 Greetings (你好, 谢谢, 再见)
  - 3 Food Items (米饭, 面条, 苹果)
  - 3 Basic Words (是, 不是, 水)

- **Try flipping a card:**
  - Click anywhere on the card
  - Or click the "Flip" button
  - Click again to flip back

### Step 3: Navigate Between Cards

- Use **"Previous"** and **"Next"** buttons
- Or use the card counter to see your position (e.g., "3 / 9")

### Step 4: Add Your First Card

1. Click the **"Add Card"** button or scroll to the form
2. Fill in the form:
   - Select a **Category** (Greetings, Food Items, or Basic Words)
   - Enter **Chinese** text (e.g., "你好")
   - Enter **English** translation (e.g., "Hello")
   - (Optional) Pick a **Card Color**
   - (Optional) Upload an **Audio File**
3. Click **"Add Card"** to save

### Step 5: Customize Your Experience

- **Change Card Colors:**
  - Set individual card colors when adding/editing
  - Or use "Apply to All" to change all cards at once

- **Toggle Dark/Light Mode:**
  - Click the 🌙/☀️ button in the top right
  - Your preference is saved automatically

### Step 6: Manage Your Cards

- **Edit a Card:**
  - Navigate to the card you want to edit
  - Click "Edit Card"
  - Enter new Chinese and English text
  - Changes save automatically

- **Delete a Card:**
  - Navigate to the card you want to delete
  - Click "Delete Card"
  - Confirm deletion

- **View All Cards:**
  - Click "Show All Cards" to see a list of all your cards

### Step 7: Audio Pronunciation (Optional)

1. When adding a card, click "Choose File" under Audio File
2. Select an MP3 or WAV file
3. After adding, you'll see a 🔊 button on the card
4. Click it to play the pronunciation

---

## 📋 Common Tasks

### Adding Multiple Cards Quickly

1. Fill out the form
2. Click "Add Card"
3. Form clears automatically
4. Enter next card
5. Repeat!

### Changing All Card Colors

1. Pick a color using the "Global Theme Color" picker
2. Click "Apply to All"
3. All cards update instantly

### Switching Themes

1. Click the theme toggle button (🌙/☀️) in the header
2. Theme switches immediately
3. Preference saves automatically

---

## 💡 Tips

- **Practice regularly:** Review cards daily for better retention
- **Use audio:** Add pronunciation files for better learning
- **Color code:** Use different colors for different difficulty levels
- **Categories:** Organize cards by topic for easier review
- **Responsive:** Works great on phones and tablets too!

---

## ❓ Troubleshooting

### Cards not saving?
- Make sure you're not in private/incognito mode
- Check browser permissions for LocalStorage

### Audio not playing?
- Use supported formats (MP3, WAV)
- Keep file sizes reasonable (< 5MB recommended)

### Need to start over?
- Clear browser LocalStorage (F12 → Application → Local Storage → Clear)

---

**That's it! You're ready to start learning Chinese! 🎓**

For more detailed information, see [README.md](README.md)
