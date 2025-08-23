let playerScore = 0;
let computerScore = 0;
const resultDiv = document.getElementById('result');
const buttons = document.querySelectorAll('button');


function updateResults(message) {
    resultDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore + " | " + message;
    if (playerScore >= 5) {
        resultDiv.textContent += "You reached 5 points first! You win the game!";
    }
    if (computerScore >= 5) {
        resultDiv.textContent += "The computer reached 5 points first! You lose the game!";
    }
}

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);
    switch (randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }  
}


function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return "It's a tie!";
    } else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        return `You win! ${playerSelection} beats ${computerSelection}.`;
    } else {
        return `You lose! ${computerSelection} beats ${playerSelection}.`;
    }
}

buttons.forEach((button) => {
    
    button.addEventListener('click', function() {
        
        const playerSelection = button.id;
        const result= playRound(playerSelection, getComputerChoice());  
        if (result.startsWith("You win!")) {
            playerScore++;
        } else if (result.startsWith("You lose!")) {
            computerScore++;
        }
        updateResults(result);

        if (playerScore >= 5 || computerScore >= 5) {
         document.querySelectorAll('button').forEach(btn => btn.disabled = true);}
    }); 
});

