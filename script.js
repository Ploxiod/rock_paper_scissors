/* This is the pseudocode:
Create a function for computer's choice (getComputerChoice)
getComputerChoice should pick a random number
This random number should be then attached to a string value "rock", "paper" or "scissors"
Create a function for human choice (getHumanChoice)
getHumanChoice should prompt to ask the choice to the player
Create a humanScore and computerScore variable
Create playRound function to store the choices to variables and play a round
playRound should be case-insensitive
playRound should compares the two variables
playRound should console.log the results of the round
playRound should increment humanScore or computerScore according to the result
Create playGame function that keeps track of the score for 5 rounds
*/


let computerChoice;
function getComputerChoice (){
    computerChoice = Math.random() * 100;
    computerChoice = Math.floor(computerChoice);
    if (computerChoice <= 33) {
        computerChoice = "scissors";
    }
    else if (33 < computerChoice && computerChoice <= 66) {
        computerChoice = "rock";
    }
    else {
        computerChoice = "paper";
    };
}


let humanChoice
function getHumanChoice() {
    humanChoice = prompt("Rock, Paper or Scissors?");
    humanChoice = humanChoice.toLowerCase();
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

let humanScore = 0;
let computerScore = 0;

function playRound (humanSelection, computerSelection)  {
    getHumanChoice();
    getComputerChoice();
    if (humanChoice == "rock" && computerChoice == "scissors") {
        humanScore ++;
    }
    else if (humanChoice == "paper" && computerChoice == "rock") {
        humanScore ++;
    }
    else if (humanChoice == "scissors" && computerChoice == "paper") {
        humanScore ++;
    }
    else if (humanChoice == computerChoice) {}
    else {
        computerScore ++;
    }
}

function playGame() {
        playRound();
    console.log(humanChoice);
    console.log(humanScore);
    console.log(computerChoice);
    console.log(computerScore);
        playRound();
    console.log(humanChoice);
    console.log(humanScore);
    console.log(computerChoice);
    console.log(computerScore);
        playRound();
    console.log(humanChoice);
    console.log(humanScore);
    console.log(computerChoice);
    console.log(computerScore);
        playRound();
    console.log(humanChoice);
    console.log(humanScore);
    console.log(computerChoice);
    console.log(computerScore);
        playRound();
    console.log(humanChoice);
    console.log(humanScore);
    console.log(computerChoice);
    console.log(computerScore);
}

playGame();




