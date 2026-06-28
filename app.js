const player1Button = document.querySelector('#player1Button');
const player2Button = document.querySelector('#player2Button');
const resetButton = document.querySelector('#resetButton');
const player1Span =  document.querySelector('#player1Score');
const player2Span =  document.querySelector('#player2Score');
const winningScoreSelect = document.querySelector('#playto')
let player1Score = 0;
let player2Score = 0;
let winningScore = 0;
let isGameOver = false;
winningScore = Number(winningScoreSelect.value);

player1Button.addEventListener('click', function(){
    if(!isGameOver){
        player1Score +=1
        if(player1Score === winningScore){
            isGameOver = true;
            player1Span.classList.add('has-text-success');
            player2Span.classList.add('has-text-danger');
            player1Button.disabled = true;
            player2Button.disabled = true;
        }   
    player1Span.textContent = player1Score;
    }

})

player2Button.addEventListener('click', function(){
    if(!isGameOver){
        player2Score +=1
        if(player2Score === winningScore){
            isGameOver = true;
            // these classes are from bulma
            player1Span.classList.add('has-text-danger');
            player2Span.classList.add('has-text-success');
            // this is from bulma
            player1Button.disabled = true;
            player2Button.disabled = true;
        }
    player2Span.textContent=player2Score;
    }

})

function reset(){
    isGameOver = false;
    player1Score = 0;
    player2Score = 0
    player1Span.textContent = 0;
    player2Span.textContent = 0;
    player1Span.classList.remove('has-text-success', 'has-text-danger');
    player2Span.classList.remove('has-text-success', 'has-text-danger');
    player1Button.disabled = false;
    player2Button.disabled = false;
}

resetButton.addEventListener('click', reset)

function updateWinningScore(event){
    winningScore = parseInt(this.value);
    // console.log(event?.target.value)
    // winningScore = event?.target.value;
   reset();
}

winningScoreSelect.addEventListener('change', updateWinningScore);



//Refacting using object 
/*
let player1 = {
    score : 0,
    button: document.querySelector('#player1Button'),
    display: document.querySelector('#player1Score')
}
let player2 = {
    score : 0,
    button: document.querySelector('#player2Button'),
    display: document.querySelector('#player2Score')
}
const resetButton = document.querySelector('#resetButton');
const winningScoreSelect = document.querySelector('#playto')
let winningScore = 0;
let isGameOver = false;
winningScore = Number(winningScoreSelect.value);

function updateScores(player, opponent){
    if(!isGameOver){
        player.score +=1;
        if(player.score === winningScore){
            isGameOver = true;
            player.display.classList.add('has-text-success');
            opponent.display.classList.add('has-text-danger');
            player.button.disabled = true;
            opponent.button.disabled = true;
        }   
    player.display.textContent = player.score;
    }

}
player1.button.addEventListener('click', function(){
  updateScores(player1, player2)
})

player2.button.addEventListener('click', function(){
   updateScores(player2, player1)
})

// function reset(){
//     isGameOver = false;
//     player1.score = 0;
//     player2.score = 0
//     player1.display.textContent = 0;
//     player2.display.textContent = 0;
//     player1.display.classList.remove('has-text-success', 'has-text-danger');
//     player2.display.classList.remove('has-text-success', 'has-text-danger');
//     player1.button.disabled = false;
//     player2.button.disabled = false;
// }
//or
function reset(){
    isGameOver = false;
    for(let p of[player1, player2]){
        p.score = 0;
        p.display.textContent =0;
        p.display.classList.remove('has-text-success', 'has-text-danger');
        p.button.disabled = false
    }
}


resetButton.addEventListener('click', reset)

function updateWinningScore(event){
    winningScore = parseInt(this.value);
   reset();
}

winningScoreSelect.addEventListener('change', updateWinningScore);
*/