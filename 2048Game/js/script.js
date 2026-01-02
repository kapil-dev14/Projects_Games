let board = [];
let score = 0;
let touchStartX = 0;
let touchStartY = 0;
let hasWon = false;

// DOM elements
const gridElement = document.getElementById("grid");
const scoreElement = document.getElementById("score");
const newGameButton = document.getElementById("newGame");
const restartButton = document.getElementById("restartButton");
const gameMessage = document.getElementById("gameMessage");
const messageText = document.getElementById("messageText");

// Initialize game
function init() {
  board = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  score = 0;
  hasWon = false;
  updateScore();
  hideMessage();
  addNewTile();
  renderBoard();
  // console.log(board);
}

// Add new tile (2 or 4) to random empty cell
function addNewTile() {
  const emptyCells = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) {
        emptyCells.push({ row: r, col: c });
      }
    }
  }

  if (emptyCells.length > 0) {
    const randomCell =
      emptyCells[Math.floor(Math.random() * emptyCells.length)];
    board[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
  }
}

// Render board to DOM
function renderBoard() {
  // Remove all existing tiles
  const existingTiles = gridElement.querySelectorAll(".tile");
  existingTiles.forEach((tile) => tile.remove());

  // Add tiles based on board state
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] !== 0) {
        createTile(r, c, board[r][c]);
      }
    }
  }
}

// Create tile element
function createTile(row, col, value, isNew = false, isMerged = false) {
  const tile = document.createElement("div");
  tile.className = `tile tile-${value}`;
  if (isNew) tile.classList.add("tile-new");
  if (isMerged) tile.classList.add("tile-merged");

  tile.textContent = value;

  // Calculate position
  const cellSize = (gridElement.offsetWidth - 60) / 4;
  const left = col * (cellSize + 15) + 15;
  const top = row * (cellSize + 15) + 15;
  console.log(cellSize);

  tile.style.left = left + "px";
  tile.style.top = top + "px";

  gridElement.appendChild(tile);
}

// Update score display
function updateScore() {
  scoreElement.textContent = score;
}

// Move tiles in specified direction
function move(direction) {
  let moved = false;
  const newBoard = JSON.parse(JSON.stringify(board));

  if (direction === "left") {
    for (let r = 0; r < 4; r++) {
      const row = board[r].filter((val) => val !== 0);
      const merged = [];

      for (let i = 0; i < row.length; i++) {
        if (
          i < row.length - 1 &&
          row[i] === row[i + 1] &&
          !merged[i] &&
          !merged[i + 1]
        ) {
          row[i] *= 2;
          score += row[i];
          row.splice(i + 1, 1);
          merged[i] = true;

          if (row[i] === 2048 && !hasWon) {
            hasWon = true;
            setTimeout(() => showMessage("You Win!"), 300);
          }
        }
      }

      while (row.length < 4) row.push(0);
      newBoard[r] = row;
    }
  } else if (direction === "right") {
    for (let r = 0; r < 4; r++) {
      const row = board[r].filter((val) => val !== 0);
      const merged = [];

      for (let i = row.length - 1; i >= 0; i--) {
        if (i > 0 && row[i] === row[i - 1] && !merged[i] && !merged[i - 1]) {
          row[i] *= 2;
          score += row[i];
          row.splice(i - 1, 1);
          merged[i] = true;
          i++;

          if (row[i - 1] === 2048 && !hasWon) {
            hasWon = true;
            setTimeout(() => showMessage("You Win!"), 300);
          }
        }
      }

      while (row.length < 4) row.unshift(0);
      newBoard[r] = row;
    }
  } else if (direction === "up") {
    for (let c = 0; c < 4; c++) {
      const col = [];
      for (let r = 0; r < 4; r++) {
        if (board[r][c] !== 0) col.push(board[r][c]);
      }

      const merged = [];
      for (let i = 0; i < col.length; i++) {
        if (
          i < col.length - 1 &&
          col[i] === col[i + 1] &&
          !merged[i] &&
          !merged[i + 1]
        ) {
          col[i] *= 2;
          score += col[i];
          col.splice(i + 1, 1);
          merged[i] = true;

          if (col[i] === 2048 && !hasWon) {
            hasWon = true;
            setTimeout(() => showMessage("You Win!"), 300);
          }
        }
      }

      while (col.length < 4) col.push(0);
      for (let r = 0; r < 4; r++) {
        newBoard[r][c] = col[r];
      }
    }
  } else if (direction === "down") {
    for (let c = 0; c < 4; c++) {
      const col = [];
      for (let r = 0; r < 4; r++) {
        if (board[r][c] !== 0) col.push(board[r][c]);
      }

      const merged = [];
      for (let i = col.length - 1; i >= 0; i--) {
        if (i > 0 && col[i] === col[i - 1] && !merged[i] && !merged[i - 1]) {
          col[i] *= 2;
          score += col[i];
          col.splice(i - 1, 1);
          merged[i] = true;
          i++;

          if (col[i - 1] === 2048 && !hasWon) {
            hasWon = true;
            setTimeout(() => showMessage("You Win!"), 300);
          }
        }
      }

      while (col.length < 4) col.unshift(0);
      for (let r = 0; r < 4; r++) {
        newBoard[r][c] = col[r];
      }
    }
  }

  // Check if board changed
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] !== newBoard[r][c]) {
        moved = true;
      }
    }
  }

  if (moved) {
    board = newBoard;
    addNewTile();
    renderBoard();
    updateScore();

    if (isGameOver()) {
      setTimeout(() => showMessage("Game Over!"), 300);
    }
  }
}

// Check if game is over (no valid moves)
function isGameOver() {
  // Check for empty cells
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return false;
    }
  }

  // Check for possible merges horizontally
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c] === board[r][c + 1]) return false;
    }
  }

  // Check for possible merges vertically
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === board[r + 1][c]) return false;
    }
  }

  return true;
}

// Show game message
function showMessage(text) {
  messageText.textContent = text;
  gameMessage.classList.add("show");
}

// Hide game message
function hideMessage() {
  gameMessage.classList.remove("show");
}

// Keyboard controls
document.addEventListener("keydown", (e) => {
  if (gameMessage.classList.contains("show")) return;

  switch (e.key) {
    case "ArrowLeft":
      e.preventDefault();
      move("left");
      break;
    case "ArrowRight":
      e.preventDefault();
      move("right");
      break;
    case "ArrowUp":
      e.preventDefault();
      move("up");
      break;
    case "ArrowDown":
      e.preventDefault();
      move("down");
      break;
  }
});

// Touch controls for mobile
gridElement.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
});

gridElement.addEventListener("touchend", (e) => {
  if (gameMessage.classList.contains("show")) return;

  const touchEndX = e.changedTouches[0].clientX;
  const touchEndY = e.changedTouches[0].clientY;

  const deltaX = touchEndX - touchStartX;
  const deltaY = touchEndY - touchStartY;

  const minSwipeDistance = 30;

  if (Math.abs(deltaX) > Math.abs(deltaY)) {
    if (Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX > 0) {
        move("right");
      } else {
        move("left");
      }
    }
  } else {
    if (Math.abs(deltaY) > minSwipeDistance) {
      if (deltaY > 0) {
        move("down");
      } else {
        move("up");
      }
    }
  }
});

// Button event listeners
newGameButton.addEventListener("click", init);
restartButton.addEventListener("click", init);

// Start game
init();
