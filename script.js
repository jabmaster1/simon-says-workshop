// DOM ELEMENTS

const tiles = document.querySelectorAll('.tile');
const board = document.querySelector('.board');
const startBtn = document.getElementById('startBtn');
const roundEl = document.getElementById('round');
const messageEl = document.getElementById('message');

// GAME STATE

const COLORS = ['green', 'red', 'yellow', 'blue']

let simonSequence = []; // The full pattern Simon generates
let playerIndex = 0; // Where the player currently is in the sequence
let round = 0; // Round Conter
let isSimonPlaying = false; // Lock clicks while sequence is playing
let isGameActive = false; // Prevent clicks before starting

// START GAME + RESET STATE

startBtn.addEventListener('click', startGame);

function startGame() {
    // Reset state
    simonSequence = [];
    playerIndex = 0;
    round = 0;
    isGameActive = true;
    messageEl.textContent = 'Watch the sequence...'
    startBtn.disabled = true;

    nextRound();
}

// ADD RANDOM COLOR + PLAY SEQUENCE

function nextRound() {
    round++;
    roundEl.textContent = round;
    playerIndex = 0;

    // Add a new random color
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    simonSequence.push(randomColor)

    playSimonSequence();
}

function playSimonSequence() {
    isSimonPlaying = true;
    board.classList.add('disabled');
    messageEl.textContent = 'Watch the sequence...'

    // Play each color with delay
    simonSequence.forEach((color, idx) => {
        // idx is the position in the sequence(0, 1, 2,......)
        // We use it to increase the delay each step, so they play in order
        const delay = 600 * (idx + 1);
        setTimeout(() => {
            flashTile(color);
            // When the last tile finishes flashing, unlock the board
            if (idx === simonSequence.length - 1) {
                setTimeout(() => {
                    isSimonPlaying = false;
                    board.classList.remove('disabled')
                    messageEl.textContent = 'Your turn!'
                }, 450);
            }
        }, delay)
    })
}

function flashTile(color) {
    const tile = document.querySelector(`.tile[data-color ="${color}"]`);
    tile.classList.add('active');

    setTimeout(() => {
        tile.classList.remove('active');
    }, 300);
 }

tiles.forEach((tile) => {
    tile.addEventListener('click', handleTileCheck);
});

function handleTileCheck(e) {
    if(!isGameActive) return; // Not Started
    if(isSimonPlaying) return; // Locked while simon plays

    const clickedColor = e.target.dataset.color;
    
    // Flash instantly for player feedback
    flashTile(clickedColor);

    const expectedColor = simonSequence[playerIndex];

    if(clickedColor !== expectedColor) {
        endGame();
        return;
    }

    // Correct step
    playerIndex++;

    // If player finished the full sequence for this round
    if(playerIndex === simonSequence.length) {
        messageEl.textContent = 'Nice! Next round...';
        board.classList.add('disabled');
        isSimonPlaying = true;
        
        setTimeout(() => {
            nextRound();
        }, 1000)
    }
}

// GAME OVER + RESTART

function endGame() {
    isGameActive = false;
    isSimonPlaying = false;
    board.classList.add('disabled');

    messageEl.textContent = `Game Over - you reached round ${round}.`;
    startBtn.disabled = false;
}