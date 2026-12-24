function getComputerChoice(){
    switch(Math.floor(Math.random() * 3)) {
        case 0:
            return "rock";
            break;
        case 1:
            return "paper";
            break;
        case 2:
            return "scissors"
            break;
    }
}

function getHumanChoice(){
    let choice = prompt("Rock, Paper, or Scissors?");
    return choice.toLowerCase();
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){

        let x = computerChoice;
        let y = humanChoice;

        if(x === "rock" && y === "scissors"){
            console.log('You lose! Rock beats Scissors');
            computerScore++;
        } else if(x === "paper" && y === "rock"){
            console.log('You lose! Paper beats Rock');
            computerScore++;
        } else if(x === "scissors" && y === "paper"){
            console.log('You lose! Scissors beats Paper');
            computerScore++;
        } else if(y === "rock" && x === "scissors"){
            console.log('You win! Rock beats Scissors');
            humanScore++;
        } else if(y === "paper" && x === "rock"){
            console.log('You win! Paper beats Rock');
            humanScore++;
        } else if(y === "scissors" && x === "paper"){
            console.log('You win! Scissors beats Paper');
            humanScore++;
        } else if (y === x){
            console.log("It's a stalemate");
        }
    }

    for(let i = 0; i <= 4; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if(computerScore > humanScore){
        console.log(`You lost
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        Better luck next time`);
    } else if(computerScore < humanScore){
        console.log(`You win
        Your Score: ${humanScore}
        Computer Score: ${computerScore}
        You got 'em`);
    } else {
        console.log("it's a tie");
    }
}

playGame();