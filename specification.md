
---

# 📘 Software Specification

## Chinese–English Flashcard Web Application

### 1. Overview

This project is a **cross-platform flashcard application** built using **HTML, CSS, and JavaScript**.
It is optimized for **Web, Desktop, and Mobile** usage.

The app helps **beginner learners** practice Chinese vocabulary (food items, greetings, and basic words) using interactive flashcards with:

* Chinese on the **front**
* English on the **back**
* Optional **audio pronunciation**

Cards flip with a smooth **rotation animation** when clicked or when a flip button is pressed.

---

### 2. Target Platforms

* 🌐 Web browsers
* 🖥️ Desktop (via browser / PWA / Electron)
* 📱 Mobile devices (responsive design)

---

### 3. Tech Stack

| Layer     | Technology              |
| --------- | ----------------------- |
| Structure | HTML5                   |
| Styling   | CSS3 (Glassmorphism UI) |
| Logic     | JavaScript (Vanilla)    |
| Storage   | Browser LocalStorage    |
| Audio     | HTML5 Audio API         |

---

### 4. Core Features

#### 4.1 Flashcard Design

* Front side: **Chinese word**
* Back side: **English meaning**
* 3D **flip animation**
* Glassmorphism UI
* Sleek, minimal, not too colorful

#### 4.2 Card Interaction

Users can flip cards using:

* Clicking anywhere on the card
* Clicking a **Flip** button

#### 4.3 Card Management

Anyone can:

* ➕ Add new cards
* ❌ Delete existing cards
* 🎨 Change background color of cards
* 🎨 Set color for newly created cards

All data is saved in **LocalStorage**.

#### 4.4 Audio Pronunciation

* Each card can have an **audio button**
* Plays Chinese pronunciation
* Uses `.mp3` or `.wav` files

#### 4.5 Dark / Light Mode

* Toggle button
* Works across all pages
* Smooth transition

#### 4.6 Color Customization

* Per-card color
* Global theme color
* Color picker or preset options

---

### 5. UI / UX Design

#### Style: Glassmorphism

* Frosted glass effect
* Soft blur background
* Subtle shadows
* Rounded corners
* Minimal colors

#### Design Rules (Dos & Don’ts)

**DO:**

* Keep it clean
* Use soft colors
* Maintain good spacing
* Smooth animations

**DON’T:**

* No heavy gradients
* No neon colors
* No clutter
* No unnecessary features

---

### 6. Flashcard Categories (Beginner Level)

#### 6.1 Greetings

* 你好 – Hello
* 谢谢 – Thank you
* 再见 – Goodbye

#### 6.2 Food Items

* 米饭 – Rice
* 面条 – Noodles
* 苹果 – Apple

#### 6.3 Basic Words

* 是 – Yes
* 不是 – No
* 水 – Water

---

### 7. Functional Requirements

| Feature       | Description                   |
| ------------- | ----------------------------- |
| Add Card      | Input Chinese, English, Audio |
| Delete Card   | Remove selected card          |
| Flip Card     | Click / Button                |
| Save Data     | LocalStorage                  |
| Change Color  | Card + Global                 |
| Theme Toggle  | Dark / Light                  |
| Audio Play    | Button                        |
| Responsive UI | All screen sizes              |

---

### 8. Non-Functional Requirements

* Fast loading
* Offline support
* Lightweight
* Simple UI
* No external dependencies
* Easy to maintain

---

### 9. File Structure (Suggested)

```
/flashcard-app
│
├── index.html
├── style.css
├── script.js
├── audio/
│   └── nihao.mp3
└── assets/
```

---

### 10. Optional Enhancements (Only if you want later)

* Search cards
* Category filters
* Import/Export cards
* Progress tracker

*(Not included by default to keep it simple.)*

---

## ✅ Final Notes

Your app will be:

✔ Simple
✔ Sleek
✔ Modern
✔ Beginner-friendly
✔ Fully customizable
✔ Cross-platform

---
