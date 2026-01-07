const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

const gridSize = 25;           // Number of cells per row/column
const cellSize = canvas.width / gridSize; // Size of each cell (20px)

let snake = [{ x: 12, y: 12 }];           // Snake starts in the middle
let direction = { x: 0, y: -1};
let food = { x: 5, y: 5};
let gameOver = false;
let gameTimeoutId = null;
let points = 0;

function gameLoop() {
    if(gameOver){
        alert("Game over!")
        return;
    }
    else{
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGrid();
        drawSnake();
        drawFood();
        moveSnake();
        checkCollision();
        gameTimeoutId = setTimeout(gameLoop, 125); // adjust the speed of the game here, comfortable is 125
    }
}

function resetGame() {
    clearTimeout(gameTimeoutId);
    snake = [{ x: 12, y: 12 }];
    direction = { x: 0, y: -1 };
    food = { x: 5, y: 5 };
    gameOver = false;
    gameLoop();
}

function drawGrid() {
    ctx.strokeStyle = "#ccc";
    for(let x = 0; x < gridSize; x++){
        for(let y = 0; y < gridSize; y++){
            ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
    }
}

function drawSnake() {
    ctx.fillStyle = "green";
    snake.forEach(segment => {
        ctx.fillRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
    })
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(food.x * cellSize, food.y * cellSize, cellSize, cellSize);
}

function moveSnake() {
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};
    snake.unshift(head)
    
    // check if food is eaten
    if (head.x === food.x && head.y === food.y){
        points++;
        document.getElementById('points').textContent = points;
        placeFood();
    }
    else{
        snake.pop()
    }
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
    };
}

document.addEventListener('keydown', e => { 
    if (e.key === "ArrowUp" && direction.y !== 1) {
        direction = { x: 0, y: -1};
    }
    if (e.key === "ArrowDown" && direction.y !== -1) {
        direction = { x: 0, y: 1};
    }
    if (e.key === "ArrowLeft" && direction.x !== 1) {
        direction = { x: -1, y: 0};
    }
    if (e.key === "ArrowRight" && direction.x !== -1) {
        direction = { x: 1, y: 0};
    }
});


function checkCollision() {
    const head = snake[0];
    // wall collision
    if(
        head.x < 0 || head.x >= gridSize ||
        head.y < 0 || head.y >= gridSize
    ) { 
        gameOver = true;
    }
    // self collision
    for(let i = 1; i < snake.length; i++){
        if( head.x === snake[i].x && head.y === snake[i].y){
            gameOver = true;
        }
    }
}

document.getElementById('reset').addEventListener('click', resetGame);

document.addEventListener('keydown', function(e) {
    if(e.code === "Space"){
        resetGame();
    }
});

gameLoop();