const choices = document.querySelectorAll(".choice");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const roundResultEl = document.getElementById("round-result");
const roundEl = document.getElementById("round");
const resetBtn = document.getElementById("reset-btn");

let playerScore = 0;
let computerScore = 0;
let round = 1;
const maxRounds = 5;

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    if (round > maxRounds) return; // Stop after 5 rounds

    const playerChoice = choice.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = playRound(playerChoice, computerChoice);

    playerChoiceEl.textContent = playerChoice;
    computerChoiceEl.textContent = computerChoice;

    if (result === "win") {
      playerScore++;
      roundResultEl.textContent = "You Win!";
      roundResultEl.className = "win";
    } else if (result === "lose") {
      computerScore++;
      roundResultEl.textContent = "You Lose!";
      roundResultEl.className = "lose";
    } else {
      roundResultEl.textContent = "It's a Draw!";
      roundResultEl.className = "draw";
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;

    if (round === maxRounds) {
      setTimeout(showFinalResult, 500);
    } else {
      round++;
      roundEl.textContent = `Round ${round}/${maxRounds}`;
    }
  });
});

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
}

function playRound(player, computer) {
  if (player === computer) return "draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  } else {
    return "lose";
  }
}

function showFinalResult() {
  if (playerScore > computerScore) {
    roundResultEl.textContent = "🎉 You Won the Game!";
    roundResultEl.className = "win";
  } else if (playerScore < computerScore) {
    roundResultEl.textContent = "😢 Computer Won the Game!";
    roundResultEl.className = "lose";
  } else {
    roundResultEl.textContent = "🤝 It's a Tie!";
    roundResultEl.className = "draw";
  }

  choices.forEach(btn => btn.disabled = true);
  resetBtn.style.display = "inline-block";
}

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  round = 1;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerChoiceEl.textContent = "?";
  computerChoiceEl.textContent = "?";
  roundResultEl.textContent = "Make your choice!";
  roundResultEl.className = "";
  roundEl.textContent = `Round 1/${maxRounds}`;
  choices.forEach(btn => btn.disabled = false);
  resetBtn.style.display = "none";
});
