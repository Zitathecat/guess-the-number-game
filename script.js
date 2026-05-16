// Game state
let gameState = {
    points: localStorage.getItem('guessGamePoints') ? parseInt(localStorage.getItem('guessGamePoints')) : 0,
    currentNumber: null,
    maxNumber: null,
    maxAttempts: null,
    attempts: 0,
    reward: 0,
    guesses: []
};

// Initialize points display
document.addEventListener('DOMContentLoaded', () => {
    updatePointsDisplay();
});

function updatePointsDisplay() {
    document.getElementById('points').textContent = gameState.points;
    localStorage.setItem('guessGamePoints', gameState.points);
}

function startGame(difficulty) {
    // Reset game state
    gameState.guesses = [];
    gameState.attempts = 0;
    
    // Set difficulty
    if (difficulty === 1) {
        gameState.maxNumber = 100;
        gameState.maxAttempts = 8;
        gameState.reward = 2;
    } else if (difficulty === 2) {
        gameState.maxNumber = 1000;
        gameState.maxAttempts = 16;
        gameState.reward = 10;
    } else if (difficulty === 3) {
        gameState.maxNumber = 1000000;
        gameState.maxAttempts = 35;
        gameState.reward = 20;
    }
    
    // Generate random number
    gameState.currentNumber = Math.floor(Math.random() * gameState.maxNumber) + 1;
    
    // Update UI
    document.getElementById('gameTitle').textContent = 
        `Guess a number between 1 and ${gameState.maxNumber.toLocaleString()}`;
    document.getElementById('attempts').textContent = gameState.maxAttempts;
    document.getElementById('feedback').textContent = '';
    document.getElementById('guessHistory').innerHTML = '';
    
    // Switch screens
    switchScreen('game');
    
    // Focus input
    setTimeout(() => {
        document.getElementById('guessInput').focus();
    }, 100);
}

function submitGuess() {
    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    
    // Validation
    if (isNaN(guess)) {
        showFeedback('Please enter a valid number', 'invalid');
        return;
    }
    
    if (guess < 1 || guess > gameState.maxNumber) {
        showFeedback(`Number must be between 1 and ${gameState.maxNumber.toLocaleString()}`, 'invalid');
        return;
    }
    
    gameState.attempts++;
    gameState.guesses.push(guess);
    
    const feedback = document.getElementById('feedback');
    const attemptsLeft = gameState.maxAttempts - gameState.attempts;
    
    if (guess === gameState.currentNumber) {
        // Win!
        gameState.points += gameState.reward;
        updatePointsDisplay();
        feedback.textContent = '✅ Correct! You got it!';
        feedback.className = 'feedback correct';
        document.getElementById('guessInput').disabled = true;
        document.querySelector('.btn-submit').disabled = true;
        
        updateProgressBar();
        updateGuessHistory();
        
        setTimeout(() => {
            endGame(true, gameState.attempts);
        }, 1500);
    } else if (guess < gameState.currentNumber) {
        feedback.textContent = `⬆ Higher! (${attemptsLeft} attempts left)`;
        feedback.className = 'feedback higher';
        addGuessToHistory(guess, 'higher');
    } else {
        feedback.textContent = `⬇ Lower! (${attemptsLeft} attempts left)`;
        feedback.className = 'feedback lower';
        addGuessToHistory(guess, 'lower');
    }
    
    updateProgressBar();
    input.value = '';
    input.focus();
    
    // Check if out of attempts
    if (gameState.attempts >= gameState.maxAttempts && guess !== gameState.currentNumber) {
        setTimeout(() => {
            endGame(false, gameState.attempts);
        }, 1000);
    }
}

function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

function addGuessToHistory(guess, result) {
    const history = document.getElementById('guessHistory');
    const item = document.createElement('div');
    item.className = `guess-item ${result}`;
    item.textContent = guess;
    history.appendChild(item);
}

function updateGuessHistory() {
    const history = document.getElementById('guessHistory');
    history.innerHTML = '';
    gameState.guesses.forEach((guess, index) => {
        const item = document.createElement('div');
        
        let resultClass = 'neutral';
        if (guess === gameState.currentNumber) {
            resultClass = 'correct';
        } else if (guess < gameState.currentNumber) {
            resultClass = 'higher';
        } else {
            resultClass = 'lower';
        }
        
        item.className = `guess-item ${resultClass}`;
        item.textContent = guess;
        history.appendChild(item);
    });
}

function updateProgressBar() {
    const fill = document.getElementById('progressFill');
    const percentage = (gameState.attempts / gameState.maxAttempts) * 100;
    fill.style.width = percentage + '%';
    
    document.getElementById('barCount').textContent = 
        `${gameState.attempts} / ${gameState.maxAttempts}`;
}

function endGame(won, attemptsUsed) {
    const endMessage = document.getElementById('endMessage');
    const pointsEarned = document.getElementById('pointsEarned');
    
    if (won) {
        endMessage.className = 'win';
        endMessage.textContent = `🎉 You Won! 🎉\n\nYou guessed the number ${gameState.currentNumber} in ${attemptsUsed} attempt${attemptsUsed !== 1 ? 's' : ''}!`;
        pointsEarned.textContent = `+${gameState.reward} Points! Total: ${gameState.points}`;
    } else {
        endMessage.className = 'lose';
        endMessage.textContent = `💔 Game Over\n\nThe number was ${gameState.currentNumber}. Better luck next time!`;
        pointsEarned.textContent = `No points earned. Total: ${gameState.points}`;
    }
    
    switchScreen('endGame');
}

function goToMenu() {
    switchScreen('menu');
    resetGameUI();
}

function quitGame() {
    if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        switchScreen('menu');
        resetGameUI();
    }
}

function resetGameUI() {
    document.getElementById('guessInput').disabled = false;
    document.querySelector('.btn-submit').disabled = false;
    document.getElementById('guessInput').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('guessHistory').innerHTML = '';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('barCount').textContent = '0 / -';
    document.getElementById('attempts').textContent = '-';
}

function resetPoints() {
    if (confirm('Reset your score to 0? This cannot be undone.')) {
        gameState.points = 0;
        updatePointsDisplay();
        alert('Score reset!');
        goToMenu();
    }
}

function switchScreen(screenName) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    document.getElementById(screenName).classList.add('active');
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        submitGuess();
    }
}