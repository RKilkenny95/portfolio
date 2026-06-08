
// Calculator
const display = document.getElementById("display");
const keys = document.querySelectorAll(".key");

let currentNumber = "";
let previousNumber = "";
let operator = null;


function initCalculator() {
    keys.forEach(key => {
        key.addEventListener("click", () => {
            const value = key.textContent;
            console.log("Pressed:", value);   // ← add this
            handleInput(value);
        });
    });
}

function handleInput(value) {
    if (!isNaN(value)) {
        handleNumber(value);
    } else if (value === "+" || value === "*" || value === "-" || value === "/") {
        handleOperator(value)
    } else if (value === "=") {
        calculateResult()
    } else if (value === "C") {
        clearCalculator()
    }
}

function handleNumber(value) {
    if (value === "." && currentNumber.includes(".")) {
        return;
    }

    currentNumber += value;
    display.textContent = currentNumber;
}

function handleOperator(value) {

    if (currentNumber === "") return;

    previousNumber = currentNumber;
    operator = value;

    currentNumber = "";

    display.textContent = operator;
}

function calculateResult() {
    if (previousNumber === "" || currentNumber === "" || operator === null) {
        return;
    }

    const num1 = parseFloat(previousNumber);
    const num2 = parseFloat(currentNumber);

    let result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        result = num1 / num2;
    } else if (value === "=") {
        calculateResult();
    }

    display.textContent = result;

    previousNumber = "";
    currentNumber = result.toString();
    operator = null;
}

function clearCalculator() {
    currentNumber = "";
    previousNumber = "";
    operator = null;
    display.textContent = "0";
}

initCalculator();

// Rock, Paper, Scissors Game
const rpsButtons = document.querySelectorAll(".rps-btn");
const rpsMessage = document.getElementById("rps-message");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");

let playerScore = 0;
let computerScore = 0;

rpsButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const playerMove = btn.dataset.move;
        playRound(playerMove);
    });
});

function playRound(playerMove) {
    const moves = ["rock", "paper", "scissors"];
    const icons = { rock: "🪨", paper: "📄", scissors: "✂️"};
    const computerMove = moves[Math.floor(Math.random() * moves.length)];

    playerChoiceEl.textContent = icons[playerMove];
    computerChoiceEl.textContent = icons[computerMove];

    let result = "";

    if (playerMove === computerMove) {
        result = "It's a draw";
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissor" && computerMove === "paper")
    ) {
        result = "You win!";
        playerScore++;
    } else {
        result = "Computer wins!";
        computerScore++;
    }

    rpsMessage.textContent = result;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
}

playRound(playerMove);

//Certification images
const btn = document.querySelector('.cert-btn');
const img = document.querySelector('.cert-img');
const modal = document.getElementById('img-modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close');

btn.addEventListener('click', () => {
  modal.style.display = 'flex';
  modalImg.src = img.src;
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});
