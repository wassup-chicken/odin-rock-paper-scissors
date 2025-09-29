const getComputerChoice = () => {
  return Math.floor(Math.random() * 3);
};

const getHumanChoice = () => {
  let userChoice = prompt("Rock, Paper, Scissors?");

  return userChoice;
};

const playRound = (humanChoice, computerChoice) => {
  let hChoiceLower = humanChoice.toLowerCase();

  if (
    hChoiceLower !== "rock" &&
    hChoiceLower !== "paper" &&
    hChoiceLower !== "scissors"
  )
    return;

  let cChoice;
  switch (computerChoice) {
    case 0:
      cChoice = "rock";
      break;
    case 1:
      cChoice = "paper";
      break;
    case 2:
      cChoice = "scissors";
      break;
    default:
      cChoice = "rock";
      break;
  }
  console.log("Computer Choice: " + cChoice);
  console.log("Human Choice: " + hChoiceLower);

  let winner;
  //when human wins
  if (hChoiceLower === "rock" && cChoice === "scissors") {
    winner = "human";
  } else if (hChoiceLower === "scissors" && cChoice === "paper") {
    winner = "human";
  } else if (hChoiceLower === "paper" && cChoice === "rock") {
    winner = "human";
  } else if (cChoice === "rock" && hChoiceLower === "scissors") {
    winner = "computer";
  } else if (cChoice === "scissors" && hChoiceLower === "paper") {
    winner = "computer";
  } else if (cChoice === "paper" && hChoiceLower === "rock") {
    winner = "computer";
  } else {
    winner = null;
  }

  return winner;
};

const playGame = () => {
  let humanScore = 0;
  let computerScore = 0;

  let i = 0;
  while (i < 5) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    const winner = playRound(humanSelection, computerSelection);
    if (winner === undefined) {
      console.log("Sorry, winner isn't defined");
      continue;
    }
    if (winner == "human") {
      humanScore++;
      console.log("Human Wins!");
    } else if (winner === "computer") {
      computerScore++;
      console.log("Computer Wins!");
    } else {
      console.log("It's a tie!");
    }
    console.log(
      "Current Score: " +
        "Human: " +
        humanScore +
        "  :  " +
        " Computer: " +
        computerScore
    );
    i++;
  }
};

playGame();
