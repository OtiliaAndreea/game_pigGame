'use strict';

//selectarea elementelor
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
    
const score0 = document.querySelector('#score--0');
const score1 = document.getElementById('score--1');

const currentScore0 = document.getElementById('current--0');
const currentScore1 = document.getElementById('current--1');

const dice = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');


score0.textContent = 0;
score1.textContent = 0;

const scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;   //player 1 este 0 si player 2 e 1
let playing = true;


const init = function () {
    score0.textContent = 0;
    score1.textContent = 0;

    currentScore0.textContent = 0;
    currentScore1.textContent = 0;

    player0.classList.remove('player--winner', 'player--active');
    player1.classList.remove('player--winner', 'player--active');

    player0.classList.add('player--active');
    player1.classList.remove('player--active');
    playing = true;
    currentScore = 0;
    const scores = [0, 0];
    activePlayer = 0;
    dice.classList.add('hidden');
}
init();


const switchPlayer = function () {
    document.getElementById(`current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
        
    player0.classList.toggle('player--active');
    player1.classList.toggle('player--active');
    
}

dice.classList.add('hidden');

//invartirea zarului
btnRoll.addEventListener('click', function () {
    if (playing) {
        //generarea numarului
        const diceNr = Math.trunc(Math.random() * 6) + 1;

        //afisarea zarului
        console.log(diceNr);
        dice.classList.remove('hidden');
        dice.src = `dice-${diceNr}.png`;

        //daca e 1 se da next
        if (diceNr !== 1) {
            //adaugarea nr la scor
            currentScore += diceNr;
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;
            //currentScore0.textContent = currentScore;

        } else {
            //next player
            switchPlayer();
        }
    }
});



btnHold.addEventListener('click', function(){

    if (playing) {
        //adaugare scor in casuta current la playerul activ care da hold
        //scores[1] = scores[1] + currentScore;
    
        scores[activePlayer] += currentScore;
        document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

        // //verificare daca e >=100 si a CASTIGAT
        if (scores[activePlayer] >= 100) {
            playing = false;
            dice.classList.add('hidden');
            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
            document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
        } else {
            // //daca nu ...schimbarea playerilor si continuarea jocului
            switchPlayer();
        }
    }
});


btnNew.addEventListener('click', init);


