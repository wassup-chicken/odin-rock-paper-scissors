const getComputerChoice = () => {
  return Math.floor(Math.random() * 3);
};
let humanScore = 0;
let computerScore = 0;
let winner = "";

const enablePlayButton = (enable) => {
  const buttons = document.querySelectorAll("#play");

  buttons.forEach((btn) => {
    btn.disabled = enable;
  });
};

const playRound = (hc) => {
  enablePlayButton(false);
  const humanChoice = hc;
  const computerChoice = getComputerChoice();
  let hChoiceLower = humanChoice.toLowerCase();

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
  const info = document.querySelector(".results > .info");
  const hscore = document.querySelector(".human");
  const cscore = document.querySelector(".machine");

  if (winner === undefined) {
    console.log("Sorry, winner isn't defined");
  }
  if (winner == "human") {
    humanScore++;
    console.log("Human Wins the round!");
    info.textContent = "Human wins the round!";
    hscore.textContent = humanScore;
  } else if (winner === "computer") {
    computerScore++;
    console.log("Computer Wins!");
    info.textContent = "Machine wins the round!";
    cscore.textContent = computerScore;
  } else {
    console.log("It's a tie!");
    info.textContent = "It's a tie!";
  }
  console.log(
    "Current Score: " +
      "Human: " +
      humanScore +
      "  :  " +
      " Computer: " +
      computerScore
  );

  if (humanScore === 5 || computerScore === 5) {
    //set Score;
    const w = humanScore === 5 ? "Human" : "Computer";

    enablePlayButton(true);

    const res = document.querySelector(".results");
    const winnerAnnounce = document.createElement("div");
    winnerAnnounce.textContent = `Winner is: ${w}`;
    res.appendChild(winnerAnnounce);

    const playAgainBtn = document.createElement("button");
    playAgainBtn.style.width = 300;
    playAgainBtn.style.background = "#F7CAC9";
    playAgainBtn.textContent = "Replay!";
    res.appendChild(playAgainBtn);

    playAgainBtn.addEventListener("click", function () {
      playAgainBtn.remove();
      info.textContent = "";
      winnerAnnounce.textContent = "";
      hscore.textContent = 0;
      cscore.textContent = 0;
      humanScore = 0;
      computerScore = 0;
      playRound();
    });
  }
};

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    playRound(btn.className);
  });
});
