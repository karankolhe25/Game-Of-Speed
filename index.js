let timeLeft = 10;
let score = 0;
let timer;

const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const clickBtn = document.getElementById("clickBtn");
const startBtn = document.getElementById("startBtn");
const gameOverMsg = document.getElementById("gameOverMsg");

clickBtn.disabled = true;

startBtn.addEventListener("click", () => {
    timeLeft = 10;
    score = 0;

    timeDisplay.textContent = timeLeft;
    scoreDisplay.textContent = score;
    gameOverMsg.textContent = "";
    clickBtn.disabled = false;

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            clickBtn.disabled = true;
            gameOverMsg.textContent = "Game Over! Your final score is " + score;
        }
    }, 1000);
});

clickBtn.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
});
