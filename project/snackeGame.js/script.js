const gameBoard = document.querySelector(".gameBoard");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const movesEl = document.getElementById("moves");

let step = 20;
let direction = null;
let gameInterval = null;
let snakeBody = [{ x: 20, y: 20 }];
let score = 0;
let highScore = localStorage.getItem("snakeHighScore") || 0;
let moves = 0;

const boardWidth = gameBoard.clientWidth;
const boardHeight = gameBoard.clientHeight;
const snakeSize = 20;

// Food
let food = document.createElement("div");
food.classList.add("food");
gameBoard.appendChild(food);
spawnFood();

// Init UI
scoreEl.textContent = score;
highScoreEl.textContent = highScore;
movesEl.textContent = moves;

// Controls
document.addEventListener("keydown", (event) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }
  if (event.key === "ArrowRight" && direction !== "left") direction = "right";
  if (event.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (event.key === "ArrowUp" && direction !== "down") direction = "up";
  if (event.key === "ArrowDown" && direction !== "up") direction = "down";

  if (!gameInterval) gameInterval = setInterval(gameLoop, 200);
});

// Game Loop
function gameLoop() {
  if (!direction) return;

  let head = { ...snakeBody[0] };
  if (direction === "right") head.x += step;
  if (direction === "left") head.x -= step;
  if (direction === "up") head.y -= step;
  if (direction === "down") head.y += step;

  // Moves++
  moves++;
  movesEl.textContent = moves;

  // Wall collision
  if (
    head.x < 0 || head.y < 0 ||
    head.x + snakeSize > boardWidth ||
    head.y + snakeSize > boardHeight
  ) {
    gameOver();
    return;
  }

  // Self collision
  for (let i = 0; i < snakeBody.length; i++) {
    if (snakeBody[i].x === head.x && snakeBody[i].y === head.y) {
      gameOver();
      return;
    }
  }

  snakeBody.unshift(head);

  // Eat food
  if (head.x === parseInt(food.style.left) && head.y === parseInt(food.style.top)) {
    score++;
    scoreEl.textContent = score;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("snakeHighScore", highScore);
      highScoreEl.textContent = highScore;
    }
    spawnFood();
  } else {
    snakeBody.pop();
  }

  drawSnake();
}

// Draw Snake
function drawSnake() {
  gameBoard.querySelectorAll(".snake").forEach(seg => seg.remove());

  snakeBody.forEach((part, index) => {
    let segment = document.createElement("div");
    segment.classList.add("snake");
    if (index === 0) segment.classList.add("head");
    segment.style.left = part.x + "px";
    segment.style.top = part.y + "px";
    gameBoard.appendChild(segment);
  });
}

// Spawn Food
function spawnFood() {
  let foodX = Math.floor(Math.random() * (boardWidth / step)) * step;
  let foodY = Math.floor(Math.random() * (boardHeight / step)) * step;
  food.style.left = foodX + "px";
  food.style.top = foodY + "px";
}

// Game Over
function gameOver() {
  clearInterval(gameInterval);
  alert("💀 Game Over! Score: " + score);

  snakeBody = [{ x: 20, y: 20 }];
  direction = null;
  gameInterval = null;

  score = 0;
  moves = 0;

  scoreEl.textContent = score;
  movesEl.textContent = moves;

  drawSnake();
  spawnFood();
}
