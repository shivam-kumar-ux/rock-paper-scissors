let humanScore = 0;
    let computerScore = 0;
    let round = 0;
    const maxRounds = 5;

    function getComputerChoice() {
      const random = Math.floor(Math.random() * 3);
      if (random === 0) return "rock";
      if (random === 1) return "paper";
      return "scissors";
    }

    function playRound(humanChoice) {

      if (round >= maxRounds) {
        return;
      }

      const computerChoice = getComputerChoice();
      let resultText = "";

      if (humanChoice === computerChoice) {
        resultText = "It's a draw!";
      }
      else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
      ) {
        humanScore++;
        resultText = "You win! " + humanChoice + " beats " + computerChoice;
      }
      else {
        computerScore++;
        resultText = "You lose! " + computerChoice + " beats " + humanChoice;
      }

      round++;

      document.getElementById("result").innerText = resultText;
      document.getElementById("score").innerText =
        "You: " + humanScore + " | Computer: " + computerScore;

      if (round === maxRounds) {
        if (humanScore > computerScore) {
          document.getElementById("finalResult").innerText = "🎉 You Won The Game!";
        } else if (computerScore > humanScore) {
          document.getElementById("finalResult").innerText = "💻 Computer Won The Game!";
        } else {
          document.getElementById("finalResult").innerText = "🤝 It's a Draw Game!";
        }
      }
    }

    function resetGame() {
      humanScore = 0;
      computerScore = 0;
      round = 0;

      document.getElementById("result").innerText = "";
      document.getElementById("score").innerText = "You: 0 | Computer: 0";
      document.getElementById("finalResult").innerText = "";
    }