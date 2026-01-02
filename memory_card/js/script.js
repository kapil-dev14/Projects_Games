// Card emoji sets for different difficulties
const cardSets = {
  easy: ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"],
  medium: ["🍎", "🍌", "🍇", "🍊", "🍓", "🍒", "🍑", "🥝"],
  hard: ["⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸"],
};

// Game state variables
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let canFlip = true;
let gameStarted = false;

// DOM elements
const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const gameMessage = document.getElementById("gameMessage");
const finalMoves = document.getElementById("finalMoves");
const finalTime = document.getElementById("finalTime");
const difficultySelect = document.getElementById("difficulty");

// Initialize game
function initGame() {
  // Reset game state
  cards = [];
  flippedCards = [];
  matchedPairs = 0;
  moves = 0;
  timer = 0;
  gameStarted = false;
  canFlip = true;

  // Clear timer
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  // Update displays
  movesDisplay.textContent = "0";
  timerDisplay.textContent = "0:00";
  gameMessage.classList.remove("show");

  // Get difficulty
  const difficulty = difficultySelect.value;
  const cardEmojis = cardSets[difficulty];

  // Adjust grid based on difficulty
  if (difficulty === "hard") {
    gameBoard.style.gridTemplateColumns = "repeat(5, 1fr)";
  } else {
    gameBoard.style.gridTemplateColumns = "repeat(4, 1fr)";
  }

  // Create card pairs
  const cardPairs = [...cardEmojis, ...cardEmojis];

  // Shuffle cards
  cards = shuffle(cardPairs);

  // Render cards
  renderCards();
}

// Shuffle array using Fisher-Yates algorithm
function shuffle(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Render cards to the board
function renderCards() {
  gameBoard.innerHTML = "";

  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = index;
    card.dataset.emoji = emoji;

    card.innerHTML = `
                    <div class="card-face card-back"></div>
                    <div class="card-face card-front">${emoji}</div>
                `;

    card.addEventListener("click", () => flipCard(card, index));
    gameBoard.appendChild(card);
  });
}

// Start timer on first card flip
function startTimer() {
  if (!gameStarted) {
    gameStarted = true;
    timerInterval = setInterval(() => {
      timer++;
      const minutes = Math.floor(timer / 60);
      const seconds = timer % 60;
      timerDisplay.textContent = `${minutes}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }, 1000);
  }
}

// Flip card
function flipCard(card, index) {
  // Prevent flipping if conditions aren't met
  if (
    !canFlip ||
    card.classList.contains("flipped") ||
    card.classList.contains("matched") ||
    flippedCards.length >= 2
  ) {
    return;
  }

  // Start timer on first flip
  startTimer();

  // Flip the card
  card.classList.add("flipped");
  flippedCards.push({ card, index, emoji: card.dataset.emoji });

  // Check for match when two cards are flipped
  if (flippedCards.length === 2) {
    moves++;
    movesDisplay.textContent = moves;
    canFlip = false;

    setTimeout(checkMatch, 800);
  }
}

// Check if flipped cards match
function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.emoji === card2.emoji) {
    // Cards match
    card1.card.classList.add("matched");
    card2.card.classList.add("matched");
    matchedPairs++;

    // Check if game is complete
    if (matchedPairs === cards.length / 2) {
      endGame();
    }
  } else {
    // Cards don't match - flip them back
    card1.card.classList.remove("flipped");
    card2.card.classList.remove("flipped");
  }

  // Reset for next turn
  flippedCards = [];
  canFlip = true;
}

// End game
function endGame() {
  clearInterval(timerInterval);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;
  const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  finalMoves.textContent = moves;
  finalTime.textContent = timeString;

  setTimeout(() => {
    gameMessage.classList.add("show");
  }, 500);
}

// Format time display
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// Event listeners
restartBtn.addEventListener("click", initGame);
playAgainBtn.addEventListener("click", initGame);
difficultySelect.addEventListener("change", initGame);

// Start the game
initGame();
