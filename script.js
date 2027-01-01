const scoreDisplay = document.querySelector(".score");
const roundWinner = document.querySelector(".winner");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3);

  switch (choice) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}

function endRound(whoScored) {
  let winner = "";
  switch (whoScored) {
    case "human":
      humanScore++;
      winner = "human";
      break;
    case "computer":
      computerScore++;
      winner = "computer";
      break;
    default:
      winner = "tie";
  }

  scoreDisplay.textContent = `Score: Human ${humanScore} | Computer ${computerScore}`;
  roundWinner.textContent = winner;

  if (humanScore === 5 || computerScore === 5) {
    roundWinner.textContent = `GAME OVER ${winner} WINS!`;
    humanScore = 0;
    computerScore = 0;
  }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "rock" && computerChoice === "scissors") {
    endRound("human");
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    endRound("human");
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    endRound("human");
  } else if (computerChoice === "rock" && humanChoice === "scissors") {
    endRound("computer");
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    endRound("computer");
  } else if (computerChoice === "scissors" && humanChoice === "paper") {
    endRound("computer");
  } else {
    winner = "tie";
  }
}

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

rockButton.addEventListener("click", (event) => {
  playRound("rock", getComputerChoice());
});

paperButton.addEventListener("click", (event) => {
  playRound("paper", getComputerChoice());
});

scissorsButton.addEventListener("click", (event) => {
  playRound("scissors", getComputerChoice());
});
