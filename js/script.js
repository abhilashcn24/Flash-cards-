// Flashcard App - Complete Implementation

// Application State
let cards = [];
let currentCardIndex = 0;
let isFlipped = false;
let isFlipping = false;

// Category Labels
const categoryLabels = {
    greetings: 'Greetings',
    food: 'Food',
    basics: 'Basics'
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadCards();
    setupEventListeners();
    initializeTheme();
    
    if (cards.length === 0) {
        // Add default cards
        addDefaultCards();
    }
    
    renderCurrentCard();
    updateUI();
});

// Load cards from LocalStorage
function loadCards() {
    const stored = localStorage.getItem('flashcards');
    if (stored) {
        cards = JSON.parse(stored);
    }
}

// Save cards to LocalStorage
function saveCards() {
    localStorage.setItem('flashcards', JSON.stringify(cards));
}

// Add default cards
function addDefaultCards() {
    const defaultCards = [
        { id: Date.now() + 1, category: 'greetings', chinese: '你好', english: 'Hello', color: '#667eea', audio: null },
        { id: Date.now() + 2, category: 'greetings', chinese: '谢谢', english: 'Thank you', color: '#667eea', audio: null },
        { id: Date.now() + 3, category: 'greetings', chinese: '再见', english: 'Goodbye', color: '#667eea', audio: null },
        { id: Date.now() + 4, category: 'food', chinese: '米饭', english: 'Rice', color: '#667eea', audio: null },
        { id: Date.now() + 5, category: 'food', chinese: '面条', english: 'Noodles', color: '#667eea', audio: null },
        { id: Date.now() + 6, category: 'food', chinese: '苹果', english: 'Apple', color: '#667eea', audio: null },
        { id: Date.now() + 7, category: 'basics', chinese: '是', english: 'Yes', color: '#667eea', audio: null },
        { id: Date.now() + 8, category: 'basics', chinese: '不是', english: 'No', color: '#667eea', audio: null },
        { id: Date.now() + 9, category: 'basics', chinese: '水', english: 'Water', color: '#667eea', audio: null }
    ];
    
    cards = defaultCards;
    saveCards();
}

// Setup Event Listeners
function setupEventListeners() {
    // Flip button
    document.getElementById('flipBtn').addEventListener('click', flipCard);
    
    // Card click to flip
    const flashcardContainer = document.getElementById('flashcardContainer');
    flashcardContainer.addEventListener('click', (e) => {
        if (!e.target.closest('.audio-button') && !e.target.closest('.card-navigation')) {
            flipCard();
        }
    });
    
    // Add card form
    document.getElementById('addCardForm').addEventListener('submit', handleAddCard);
    
    // Control buttons
    document.getElementById('addCardBtn').addEventListener('click', () => {
        document.getElementById('addCardSection').scrollIntoView({ behavior: 'smooth' });
    });
    
    document.getElementById('editCardBtn').addEventListener('click', editCurrentCard);
    document.getElementById('deleteCardBtn').addEventListener('click', deleteCurrentCard);
    document.getElementById('showAllBtn').addEventListener('click', showAllCards);
    
    // Navigation buttons
    document.getElementById('prevCard').addEventListener('click', showPreviousCard);
    document.getElementById('nextCard').addEventListener('click', showNextCard);
    
    // Global color
    document.getElementById('applyGlobalColor').addEventListener('click', applyGlobalColor);
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Audio file handling
    document.getElementById('audioFile').addEventListener('change', handleAudioFile);
}

// Flip Card Animation
function flipCard() {
    if (isFlipping || cards.length === 0) return;
    
    isFlipping = true;
    const flashcard = document.querySelector('.flashcard');
    
    if (flashcard) {
        flashcard.classList.add('flipping');
        isFlipped = !isFlipped;
        
        // Console message for card flip
        const card = cards[currentCardIndex];
        console.log(`🔄 Card flipped: [${card.chinese}] - [${card.english}] (${isFlipped ? 'Showing English' : 'Showing Chinese'})`);
        
        if (isFlipped) {
            flashcard.classList.add('flipped');
        } else {
            flashcard.classList.remove('flipped');
        }
        
        setTimeout(() => {
            isFlipping = false;
            flashcard.classList.remove('flipping');
        }, 600);
    }
}

// Render Current Card
function renderCurrentCard() {
    const container = document.getElementById('flashcardContainer');
    
    if (cards.length === 0) {
        container.innerHTML = '<div class="glassmorphism" style="padding: 40px; text-align: center; color: white;"><p>No cards available. Add a card to get started!</p></div>';
        return;
    }
    
    const card = cards[currentCardIndex];
    const pinyinText = pinyinPro.pinyin(card.chinese, { toneType: 'num' });
    const frontColor = card.color || '#667eea';
    
    container.innerHTML = `
        <div class="flashcard ${isFlipped ? 'flipped' : ''}" style="--card-color: ${frontColor}">
            <div class="card-front" style="background: ${hexToRgba(frontColor, 0.25)};">
                <span class="card-category">${categoryLabels[card.category] || card.category}</span>
                <div class="card-content">
                    <span class="language-label">Pinyin</span>
                    <h2 class="chinese-text">${pinyinText}</h2>
                </div>
                ${card.audio ? '<button class="audio-button" onclick="playAudio(\'' + card.audio + '\')">🔊</button>' : ''}
            </div>
            <div class="card-back" style="background: ${hexToRgba(frontColor, 0.25)};">
                <span class="card-category">${categoryLabels[card.category] || card.category}</span>
                <div class="card-content">
                    <span class="language-label">English</span>
                    <h2 class="english-text">${card.english}</h2>
                </div>
                ${card.audio ? '<button class="audio-button" onclick="playAudio(\'' + card.audio + '\')">🔊</button>' : ''}
            </div>
        </div>
    `;
    
    // Reset flip state when card changes
    isFlipped = false;
    const flashcard = container.querySelector('.flashcard');
    if (flashcard) {
        flashcard.classList.remove('flipped');
    }
}

// Hex to RGBA helper
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Play Audio
function playAudio(audioData) {
    if (!audioData) return;
    
    try {
        const audio = new Audio(audioData);
        audio.play().catch(err => console.error('Audio play failed:', err));
    } catch (err) {
        console.error('Audio error:', err);
    }
}

// Update UI
function updateUI() {
    // Update card counter
    const counter = document.getElementById('cardCounter');
    if (counter) {
        counter.textContent = `${currentCardIndex + 1} / ${cards.length}`;
    }
    
    // Show/hide navigation
    const navigation = document.getElementById('cardNavigation');
    if (navigation) {
        navigation.style.display = cards.length > 0 ? 'flex' : 'none';
    }
    
    // Enable/disable navigation buttons
    const prevBtn = document.getElementById('prevCard');
    const nextBtn = document.getElementById('nextCard');
    if (prevBtn) prevBtn.disabled = currentCardIndex === 0;
    if (nextBtn) nextBtn.disabled = currentCardIndex >= cards.length - 1;
    
    // Show/hide edit/delete buttons
    const editBtn = document.getElementById('editCardBtn');
    const deleteBtn = document.getElementById('deleteCardBtn');
    if (editBtn) editBtn.style.display = cards.length > 0 ? 'inline-block' : 'none';
    if (deleteBtn) deleteBtn.style.display = cards.length > 0 ? 'inline-block' : 'none';
}

// Show Previous Card
function showPreviousCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        renderCurrentCard();
        updateUI();
    }
}

// Show Next Card
function showNextCard() {
    if (currentCardIndex < cards.length - 1) {
        currentCardIndex++;
        renderCurrentCard();
        updateUI();
    }
}

// Show All Cards
function showAllCards() {
    if (cards.length === 0) {
        alert('No cards available. Add a card to get started!');
        return;
    }
    
    let message = 'All Cards:\n\n';
    cards.forEach((card, index) => {
        message += `${index + 1}. [${categoryLabels[card.category]}] ${card.chinese} - ${card.english}\n`;
    });
    alert(message);
}

// Handle Add Card
function handleAddCard(e) {
    e.preventDefault();
    
    const chinese = document.getElementById('chineseText').value.trim();
    const english = document.getElementById('englishText').value.trim();
    const category = document.getElementById('cardCategory').value;
    const color = document.getElementById('cardColor').value;
    
    if (!chinese || !english) {
        alert('Please fill in both Chinese and English fields.');
        return;
    }
    
    const newCard = {
        id: Date.now(),
        category: category,
        chinese: chinese,
        english: english,
        color: color,
        audio: currentAudioData || null
    };
    
    cards.push(newCard);
    saveCards();
    
    // Console message for card addition
    console.log(`➕ Card added: [${chinese}] - [${english}] (Category: ${categoryLabels[category]}, Total cards: ${cards.length})`);
    
    // Reset form
    document.getElementById('addCardForm').reset();
    document.getElementById('cardColor').value = '#667eea';
    currentAudioData = null;
    
    // Show the new card
    currentCardIndex = cards.length - 1;
    renderCurrentCard();
    updateUI();
    
    // Scroll to card area
    document.querySelector('.card-area').scrollIntoView({ behavior: 'smooth' });
    
    alert('Card added successfully!');
}

let currentAudioData = null;

// Handle Audio File
function handleAudioFile(e) {
    const file = e.target.files[0];
    if (!file) {
        currentAudioData = null;
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        currentAudioData = event.target.result;
    };
    reader.readAsDataURL(file);
}

// Edit Current Card
function editCurrentCard() {
    if (cards.length === 0) return;
    
    const card = cards[currentCardIndex];
    const chinese = prompt('Enter Chinese text:', card.chinese);
    if (chinese === null) return;
    
    const english = prompt('Enter English text:', card.english);
    if (english === null) return;
    
    if (chinese.trim() && english.trim()) {
        card.chinese = chinese.trim();
        card.english = english.trim();
        saveCards();
        renderCurrentCard();
        alert('Card updated successfully!');
    }
}

// Delete Current Card
function deleteCurrentCard() {
    if (cards.length === 0) return;
    
    if (confirm('Are you sure you want to delete this card?')) {
        const deletedCard = cards[currentCardIndex];
        cards.splice(currentCardIndex, 1);
        saveCards();
        
        // Console message for card deletion
        console.log(`🗑️ Card deleted: [${deletedCard.chinese}] - [${deletedCard.english}] (Remaining cards: ${cards.length})`);
        
        if (currentCardIndex >= cards.length) {
            currentCardIndex = Math.max(0, cards.length - 1);
        }
        
        renderCurrentCard();
        updateUI();
        
        if (cards.length === 0) {
            alert('All cards deleted. Add new cards to continue.');
        }
    }
}

// Apply Global Color
function applyGlobalColor() {
    const color = document.getElementById('globalColor').value;
    
    cards.forEach(card => {
        card.color = color;
    });
    
    saveCards();
    renderCurrentCard();
    alert('Global color applied to all cards!');
}

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

function toggleTheme() {
    const body = document.body;
    const toggle = document.getElementById('themeToggle');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        toggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        toggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}

// Make playAudio globally available
window.playAudio = playAudio;
