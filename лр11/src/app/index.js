const rulesBtn = document.getElementById("rules-btn");
const closeBtn = document.getElementById("close-btn");
const rules = document.getElementById("rules");

rulesBtn.addEventListener("click", () => rules.classList.add("show"));
closeBtn.addEventListener("click", () => rules.classList.remove("show"));

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const START_SPEED = 4;
let score = 0;

// Create ball props
const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  size: 10,
  speed: START_SPEED,
  dx: 4,
  dy: -4,
};

// Create paddle props
const paddle = {
  x: canvas.width / 2 - 40,
  y: canvas.height - 20,
  w: 80,
  h: 10,
  speed: 8,
  dx: 0,
};

// Create brick props
const brickInfo = {
  w: 70,
  h: 20,
  padding: 10,
  offsetX: 45,
  offsetY: 60,
  visible: true,
};

// Create bricks
const brickRowCount = 9;
const brickColumnCount = 5;
const bricks = [];
for (let i = 0; i < brickRowCount; i++) {
  bricks[i] = [];
  for (let j = 0; j < brickColumnCount; j++) {
    const x = i * (brickInfo.w + brickInfo.padding) + brickInfo.offsetX;
    const y = j * (brickInfo.h + brickInfo.padding) + brickInfo.offsetY;
    bricks[i][j] = { x, y, ...brickInfo };
  }
}

// кольори рядів блоків (самостійне завдання: своя форма і вигляд блоків)
const brickColors = ["#e63946", "#f4a261", "#e9c46a", "#2a9d8f", "#264653"];

// Draw ball on canvas
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
  ctx.fillStyle = "#0095dd";
  ctx.fill();
  ctx.closePath();
}

// Draw paddle on canvas
function drawPaddle() {
  ctx.beginPath();
  ctx.rect(paddle.x, paddle.y, paddle.w, paddle.h);
  ctx.fillStyle = "#0095dd";
  ctx.fill();
  ctx.closePath();
}

// Draw score on canvas
// самостійне завдання: при 25 очках замість рахунку показуємо повідомлення
function drawScore() {
  ctx.font = "20px Arial";
  ctx.fillStyle = "#000";
  if (score >= 25) {
    ctx.fillStyle = "#e63946";
    ctx.fillText("ІПЗ найкращі!!!", canvas.width - 170, 30);
  } else {
    ctx.fillText(`Score: ${score}`, canvas.width - 100, 30);
  }
  ctx.fillStyle = "#000";
  ctx.fillText(`Speed: ${ball.speed}`, 20, 30);
}

// Draw bricks on canvas
// самостійне завдання: блоки у формі капсули (прямокутник із заокругленими краями)
function drawBricks() {
  bricks.forEach((column) => {
    column.forEach((brick, j) => {
      if (!brick.visible) return;
      const r = brick.h / 2;
      ctx.beginPath();
      ctx.moveTo(brick.x + r, brick.y);
      ctx.lineTo(brick.x + brick.w - r, brick.y);
      ctx.arc(brick.x + brick.w - r, brick.y + r, r, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(brick.x + r, brick.y + brick.h);
      ctx.arc(brick.x + r, brick.y + r, r, Math.PI / 2, (Math.PI * 3) / 2);
      ctx.fillStyle = brickColors[j];
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      ctx.closePath();
    });
  });
}

// Move paddle on canvas
function movePaddle() {
  paddle.x += paddle.dx;

  // Wall detection
  if (paddle.x + paddle.w > canvas.width) {
    paddle.x = canvas.width - paddle.w;
  }
  if (paddle.x < 0) {
    paddle.x = 0;
  }
}

// змінюємо швидкість м'яча, зберігаючи напрямок руху
function setBallSpeed(speed) {
  ball.speed = speed;
  ball.dx = Math.sign(ball.dx) * speed;
  ball.dy = Math.sign(ball.dy) * speed;
}

// Move ball on canvas
function moveBall() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Wall collision (right/left)
  if (ball.x + ball.size > canvas.width || ball.x - ball.size < 0) {
    ball.dx *= -1;
  }

  // Wall collision (top)
  if (ball.y - ball.size < 0) {
    ball.dy *= -1;
  }

  // Paddle collision
  if (
    ball.x - ball.size > paddle.x &&
    ball.x + ball.size < paddle.x + paddle.w &&
    ball.y + ball.size > paddle.y
  ) {
    ball.dy = -ball.speed;
  }

  // Brick collision
  bricks.forEach((column) => {
    column.forEach((brick) => {
      if (brick.visible) {
        if (
          ball.x - ball.size > brick.x && // left brick side check
          ball.x + ball.size < brick.x + brick.w && // right brick side check
          ball.y + ball.size > brick.y && // top brick side check
          ball.y - ball.size < brick.y + brick.h // bottom brick side check
        ) {
          ball.dy *= -1;
          brick.visible = false;
          increaseScore();
        }
      }
    });
  });

  // Hit bottom wall - Lose
  if (ball.y + ball.size > canvas.height) {
    showAllBricks();
    score = 0;
    setBallSpeed(START_SPEED);
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dy = -ball.speed;
  }
}

// Increase score
function increaseScore() {
  score++;

  // самостійне завдання: кожні 10 блоків швидкість м'яча +1
  if (score % 10 === 0) {
    setBallSpeed(ball.speed + 1);
  }

  // всі блоки розбиті - показуємо їх знову
  if (score % (brickRowCount * brickColumnCount) === 0) {
    showAllBricks();
  }
}

// Make all bricks appear
function showAllBricks() {
  bricks.forEach((column) => {
    column.forEach((brick) => (brick.visible = true));
  });
}

// Draw everything
function draw() {
  // clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBall();
  drawPaddle();
  drawScore();
  drawBricks();
}

// Update canvas drawing and animation
function update() {
  movePaddle();
  moveBall();

  // Draw everything
  draw();

  requestAnimationFrame(update);
}

update();

// Keydown event
function keyDown(e) {
  if (e.key === "Right" || e.key === "ArrowRight") {
    paddle.dx = paddle.speed;
  } else if (e.key === "Left" || e.key === "ArrowLeft") {
    paddle.dx = -paddle.speed;
  }
}

// Keyup event
function keyUp(e) {
  if (
    e.key === "Right" ||
    e.key === "ArrowRight" ||
    e.key === "Left" ||
    e.key === "ArrowLeft"
  ) {
    paddle.dx = 0;
  }
}

// Keyboard event handlers
document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUp);
