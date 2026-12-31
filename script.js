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

let humanScore = 0;
let computerScore = 0;
let roundCount = 1;

while (roundCount <= 5) {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);
  roundCount++;
  continue;
}

console.log(`Final Score: Human ${humanScore} | Computer ${computerScore}`);
