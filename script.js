
const state = {
    playerScore: Number(localStorage.getItem("playerScore")) || 0,
    computerScore: Number(localStorage.getItem("computerScore")) || 0
};

const playArea = document.getElementById("playarea");
const winArea = document.getElementById("win-area");
const lostArea = document.getElementById("lost-area");
const tieArea = document.getElementById("tie-area");
const nextButton = document.getElementById("next-button");

const playerScoreEl = document.getElementById("ys_score");
const computerScoreEl = document.getElementById("cs_score");

// game logic 
const choices = ["rock", "paper", "scissors"];

const winMatrix = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
};

const normalize = (choice) =>
    choice === "scissors" ? "scissor" : choice;

const getComputerChoice = () =>
    choices[Math.floor(Math.random() * choices.length)];

const getResult = (player, computer) => {
    if (player === computer) return "tie";
    return winMatrix[player] === computer ? "win" : "lose";
};

// UI CONTROL FUNCTIONS
const resetAll = () => {

    winArea.style.display = "none";
    lostArea.style.display = "none";
    tieArea.style.display = "none";
    nextButton.style.display = "none";

    document.querySelectorAll(
        "#win-area img, #lost-area img, #tie-area img"
    ).forEach(img => img.style.display = "none");
};

const updateScore = () => {
    playerScoreEl.textContent = state.playerScore;
    computerScoreEl.textContent = state.computerScore;
    localStorage.setItem("playerScore", state.playerScore);
    localStorage.setItem("computerScore", state.computerScore);
};

const showImages = (playerChoice, computerChoice, resultType) => {

    const playerImg = document.getElementById(
        `user-${normalize(playerChoice)}-${resultType}`
    );

    const computerImg = document.getElementById(
        `cpu-${normalize(computerChoice)}-${resultType}`
    );

    if (playerImg) playerImg.style.display = "block";
    if (computerImg) computerImg.style.display = "block";
};

// MAIN PLAY FUNCTION
function play(playerChoice) {

    resetAll(); 

    playArea.style.display = "none";

    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    if (result === "win") {
        state.playerScore++;
        winArea.style.display = "block";
        nextButton.style.display = "block";
    }
    else if (result === "lose") {
        state.computerScore++;
        lostArea.style.display = "block";
    }
    else {
        tieArea.style.display = "block";
    }

    showImages(playerChoice, computerChoice, result);
    updateScore();
}

function gamepage() {
    resetAll();
    playArea.style.display = "block";
}

// NAVIGATION
function opennewpage() {
    window.location.href = "winner.html";
}

// RULES MODAL
document.getElementById("rules-button")
    .addEventListener("click", () => {
        document.getElementById("rules-popup").style.display = "block";
    });

document.querySelector(".close-button")
    .addEventListener("click", () => {
        document.getElementById("rules-popup").style.display = "none";
    });

// INITIAL LOAD

updateScore();