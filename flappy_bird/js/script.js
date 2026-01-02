const bird = document.getElementById("bird");
const gameContainer = document.getElementById("gameContainer");
const scoreDisplay = document.getElementById("score");
const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");
const finalScoreDisplay = document.getElementById("finalScore");

let birdY = 250; // the vertical postion of the bird on the screen.
let birdVelocity = 0;
let gravity = 0.5;
let isGameRunning = false;
let score = 0;
let pipes = [];
let gameLoop; //timer that updates the game every 20ms
let pipeInterval; //timer that spawns new pipes every 2 seconds

function startGame() {
  startScreen.style.display = "none";
  gameOverScreen.style.display = "none";
  isGameRunning = true;
  birdY = 250;
  birdVelocity = 0;
  score = 0;
  pipes = [];
  scoreDisplay.textContent = score;

  // Clear any existing pipes
  document.querySelectorAll(".pipe").forEach((p) => p.remove());

  gameLoop = setInterval(update, 20);
  pipeInterval = setInterval(createPipe, 2000);
  createPipe();
}

function restartGame() {
  startGame();
}

function flap() {
  if (isGameRunning) {
    birdVelocity = -8;
  }
}

function createPipe() {
  const gap = 150;
  const minHeight = 50;
  const maxHeight = 400;
  const topHeight = Math.random() * (maxHeight - minHeight) + minHeight;

  const topPipe = document.createElement("div");
  topPipe.className = "pipe top";
  topPipe.style.height = topHeight + "px";
  topPipe.style.left = "400px";
  topPipe.style.top = "0";

  const bottomPipe = document.createElement("div");
  bottomPipe.className = "pipe bottom";
  bottomPipe.style.height = 600 - topHeight - gap + "px";
  bottomPipe.style.left = "400px";
  bottomPipe.style.bottom = "0";

  gameContainer.appendChild(topPipe);
  gameContainer.appendChild(bottomPipe);

  pipes.push({
    top: topPipe,
    bottom: bottomPipe,
    x: 400,
    scored: false,
  });
}

function update() {
  if (!isGameRunning) return;

  // Update bird
  birdVelocity += gravity;
  birdY += birdVelocity;
  bird.style.top = birdY + "px";

  // Rotate bird based on velocity
  const rotation = Math.min(Math.max(birdVelocity * 3, -30), 90);
  bird.style.transform = `rotate(${rotation}deg)`;

  // Check if bird hit ground or ceiling
  if (birdY > 560 || birdY < 0) {
    endGame();
    return;
  }

  // Update pipes
  pipes.forEach((pipe, index) => {
    pipe.x -= 3;
    pipe.top.style.left = pipe.x + "px";
    pipe.bottom.style.left = pipe.x + "px";

    // Check collision
    const birdLeft = 80;
    const birdRight = 120;
    const birdTop = birdY;
    const birdBottom = birdY + 40;

    if (pipe.x < birdRight && pipe.x + 60 > birdLeft) {
      const topPipeBottom = parseInt(pipe.top.style.height);
      const bottomPipeTop = 600 - parseInt(pipe.bottom.style.height);

      if (birdTop < topPipeBottom || birdBottom > bottomPipeTop) {
        endGame();
        return;
      }
    }

    // Score point
    if (!pipe.scored && pipe.x + 60 < birdLeft) {
      pipe.scored = true;
      score++;
      scoreDisplay.textContent = score;
    }

    // Remove off-screen pipes
    if (pipe.x < -60) {
      pipe.top.remove();
      pipe.bottom.remove();
      pipes.splice(index, 1);
    }
  });
}

function endGame() {
  isGameRunning = false;
  clearInterval(gameLoop);
  clearInterval(pipeInterval);
  finalScoreDisplay.textContent = `Score: ${score}`;
  gameOverScreen.style.display = "flex";
}

// Event listeners
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    flap();
  }
});

gameContainer.addEventListener("click", (e) => {
  if (!e.target.closest("button")) {
    flap();
  }
});
