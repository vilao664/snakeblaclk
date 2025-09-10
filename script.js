const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let direction = { x: 0, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;

function drawSegment(x, y, isHead = false) {
  ctx.beginPath();
  ctx.arc(
    x * gridSize + gridSize / 2,
    y * gridSize + gridSize / 2,
    gridSize / 2.2,
    0,
    Math.PI * 2
  );
  ctx.fillStyle = isHead ? "#5C3317" : "#A0522D"; // cabeça mais escura
  ctx.shadowColor = "#3e1f0f";
  ctx.shadowBlur = 8;
  ctx.fill();
  ctx.closePath();
  ctx.shadowBlur = 0;
}

function drawFood(x, y) {
  ctx.beginPath();
  ctx.arc(
    x * gridSize + gridSize / 2,
    y * gridSize + gridSize / 2,
    gridSize / 2.5,
    0,
    Math.PI * 2
  );
  ctx.fillStyle = "red";
  ctx.shadowColor = "darkred";
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.closePath();
  ctx.shadowBlur = 0;
}

function draw() {
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawFood(food.x, food.y);

  snake.forEach((segment, index) => {
    drawSegment(segment.x, segment.y, index === 0);
  });

  scoreDisplay.textContent = "Pontos: " + score;
}

function update() {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Colisão com parede
  if (head.x < 0 || head.y < 0 || head.x >= tileCount || head.y >= tileCount) {
    resetGame();
    return;
  }

  // Colisão com corpo
  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    resetGame();
    return;
  }

  snake.unshift(head);

  // Comer comida
  if (head.x === food.x && head.y === food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  } else {
    snake.pop();
  }
}

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  score = 0;
  food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
}

function gameLoop() {
  update();
  draw();
  setTimeout(gameLoop, 100);
}

document.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowUp": if (direction.y === 0) direction = { x: 0, y: -1 }; break;
    case "ArrowDown": if (direction.y === 0) direction = { x: 0, y: 1 }; break;
    case "ArrowLeft": if (direction.x === 0) direction = { x: -1, y: 0 }; break;
    case "ArrowRight": if (direction.x === 0) direction = { x: 1, y: 0 }; break;
  }
});

// Controles por toque (mobile)
let touchStartX = null;
let touchStartY = null;

canvas.addEventListener("touchstart", e => {
  const touch = e.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
});

canvas.addEventListener("touchend", e => {
  const touch = e.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy)) {
    direction = dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 };
  } else {
    direction = dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 };
  }
});

gameLoop();
