let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const check = document.querySelector('.btn.check')
const again = document.querySelector('.btn.again');
const guessedNumber = document.querySelector('.guess');
const msg = document.querySelector('.message');
const scoreLabel = document.querySelector('.score');
const highscoreLabel = document.querySelector('.highscore')
const number = document.querySelector('.number');
let isPlaying = true;

check.addEventListener('click', function(e){

    if(!isPlaying)
        return;

    if(Number(guessedNumber.value) > 20 || Number(guessedNumber.value) < 1 || guessedNumber.value === '')
    {
        alert("Please enter a number between 1 and 20")
    }
    else
    {
        if(Number(guessedNumber.value) === secretNumber)
        {
            msg.innerHTML = `You won!`
            highscoreLabel.innerHTML = score;
            number.innerHTML = secretNumber;
            document.querySelector('body').style.backgroundColor = '#60b347';
            isPlaying = false;
        }
    
        else if(Number(guessedNumber.value) > secretNumber)
        {
            msg.innerHTML = `Too High!`
            score = score - 1;
            scoreLabel.innerHTML = score;
        }
    
        else if(Number(guessedNumber.value) < secretNumber)
        {
            msg.innerHTML = `Too Low!`
            score = score - 1;
            scoreLabel.innerHTML = score;
        }
    }

    if(score === 0)
    {
        msg.innerHTML = `You Lost!`
        isPlaying = false;
        document.querySelector('body').style.backgroundColor = 'red';

    }
    
    // console.log(guessedNumber.value);
    // console.log(secretNumber);
})

again.addEventListener('click', function(){
    score = 20
    scoreLabel.innerHTML = score;
    highscoreLabel.innerHTML = 0;
    number.innerHTML = '?';
    guessedNumber.value = '';
    msg.innerHTML = `Start guessing...`;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector('body').style.backgroundColor = '#222';
    isPlaying = true;
})


