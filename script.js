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

function getHumanChoice() {
  return prompt("Enter rock, paper, or scissors: ", "rock").toLowerCase();
}

function playRound(humanChoice, computerChoice) {
  // when the choice is the same (tie)
  if (humanChoice === "rock" && computerChoice === "scissors") {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;
  } else if (computerChoice === "rock" && humanChoice === "scissors") {
    console.log(`You loose! ${computerChoice} beats ${humanChoice}`);
    computerScore++;
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    console.log(`You loose! ${computerChoice} beats ${humanChoice}`);
    computerScore++;
  } else if (computerChoice === "scissors" && humanChoice === "paper") {
    console.log(`You loose! ${computerChoice} beats ${humanChoice}`);
    computerScore++;
  } else {
    console.log("It's a tie!");
  }
}

let playerSelection = "";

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

let humanScore = 0;
let computerScore = 0;
let roundCount = 1;
