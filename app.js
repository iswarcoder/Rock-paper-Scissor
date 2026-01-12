let user_score= 0;
let computer_score=0;

const WINNING_SCORE = 25;
let gameOver = false;

const choices = document.querySelectorAll('.choise');

const userScoreEl = document.querySelector('#user-score');
const computerScoreEl = document.querySelector('#computer-score');
const messageEl = document.querySelector('#Message');

const resetBtn = document.querySelector('#reset');



const generateComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random()*3);
    return options[randomIndex]; 
}

const drawgame =() =>{
    console.log("it is a draw");
    messageEl.innerText = "Draw! Play again.";
}

const endGame = (winner) => {
    gameOver = true;

    if (winner === 'user') {
        messageEl.innerText = `Game over! You won ${user_score}-${computer_score}. Press RESET GAME to play again.`;
    } else {
        messageEl.innerText = `Game over! You lost ${user_score}-${computer_score}. Press RESET GAME to play again.`;
    }

    resetBtn?.classList.add('is-visible');
}

const resetGame = () => {
    user_score = 0;
    computer_score = 0;
    gameOver = false;

    userScoreEl.innerText = '0';
    computerScoreEl.innerText = '0';
    messageEl.innerText = 'Play a move';

    resetBtn?.classList.remove('is-visible');
}

let showWinner = (userWin, userChoice, computerChoice) =>{
    if(userWin){
        user_score++;
        userScoreEl.innerText = user_score;
        console.log("you win");
        messageEl.innerText = `You win! ${userChoice} beats ${computerChoice}.`;

        if (user_score >= WINNING_SCORE) {
            endGame('user');
        }
    }else{
        computer_score++;
        computerScoreEl.innerText = computer_score;
        console.log("computer win");
        messageEl.innerText = `You lose. ${computerChoice} beats ${userChoice}.`;

        if (computer_score >= WINNING_SCORE) {
            endGame('computer');
        }
    }
}

const playGame = (userChoice) => {
    if (gameOver) return;

      console.log("choice clicked", userChoice);
      const computerChoice = generateComputerChoice();
      console.log("computer choice", computerChoice);

      if(userChoice === computerChoice){
        drawgame();
        return;
      }

      const userWin =
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice ===  'paper');

      showWinner(userWin, userChoice, computerChoice);
}

choices.forEach((choiceEl)=> {   
    choiceEl.addEventListener("click", ()=>{
        if (gameOver) return;
        const userChoice = choiceEl.getAttribute("id");
        playGame(userChoice);
    });
});

if (resetBtn) {
    resetBtn.addEventListener('click', resetGame);
}


