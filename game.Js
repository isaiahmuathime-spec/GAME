class RockPaperScissors {
    constructor() {
        this.state = {
            playerScore: 0,
            cpuScore: 0,
            streak: 0, // Track consecutive wins
            options: ['rock', 'paper', 'scissors'],
            icons: { rock: '✊', paper: '✋', scissors: '✌️' },
            isGameOver: false,
            audioEnabled: false
        };

        // Cache new elements
        this.streakEl = document.getElementById('streak-counter');
        this.particleContainer = document.getElementById('particle-container');
        
        // ... (Keep existing cache elements and sfx from previous version)
        this.playerScoreEl = document.getElementById('player-score');
        this.cpuScoreEl = document.getElementById('cpu-score');
        this.playerHand = document.getElementById('player-hand');
        this.cpuHand = document.getElementById('cpu-hand');
        this.statusText = document.getElementById('status-text');
        this.resetBtn = document.getElementById('reset-btn');
        this.modal = document.getElementById('modal');
        this.startScreen = document.getElementById('start-screen');
        this.startBtn = document.getElementById('start-btn');

        this.sfx = {
            click: new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'),
            hover: new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'),
            tension: new Audio('https://assets.mixkit.co/active_storage/sfx/1103/1103-preview.mp3'),
            win: new Audio('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'),
            loss: new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'),
            draw: new Audio('https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3'),
            spark: new Audio('https://assets.mixkit.co/active_storage/sfx/2436/2436-preview.mp3')
        };

        this.init();
    }

    init() {
        this.startBtn.addEventListener('click', () => {
            this.startScreen.classList.add('hidden');
            this.toggleControls(true);
        });

        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const choice = btn.dataset.choice;
                this.playRound(choice);
            });
        });

        this.resetBtn.addEventListener('click', () => this.resetGame());

        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.modal.classList.add('hidden');
            this.resetGame();
        });
    }

    playRound(choice) {
        const cpuChoice = this.state.options[Math.floor(Math.random() * 3)];
        this.resolveWinner(choice, cpuChoice);
    }

    resolveWinner(p, c) {
        this.playerHand.textContent = this.state.icons[p];
        this.cpuHand.textContent = this.state.icons[c];

        if (p === c) {
            this.handleDraw();
        } else if (
            (p === 'rock' && c === 'scissors') ||
            (p === 'paper' && c === 'rock') ||
            (p === 'scissors' && c === 'paper')
        ) {
            this.handleWin();
        } else {
            this.handleLoss();
        }

        this.updateUI();
        this.showRoundModal();
        this.toggleControls(false);
    }

    handleWin() {
        this.state.streak++;
        this.statusText.textContent = `YOU WIN! STREAK: ${this.state.streak}`;
        this.statusText.style.color = "var(--player-neon)";
        this.animateScore(this.playerScoreEl);
        this.playSound('win');
        this.createSparks(); // Visual reward
    }

    handleLoss() {
        this.state.streak = 0; // Reset streak
        this.statusText.textContent = "CPU WINS THIS ROUND!";
        this.statusText.style.color = "var(--cpu-neon)";
        this.animateScore(this.cpuScoreEl);
        this.playSound('loss');
    }

    handleDraw() {
        this.state.streak = 0; // Streak breaks on draw
        this.statusText.textContent = "IT'S A DRAW!";
        this.statusText.style.color = "white";
        this.playSound('draw');
    }

    createSparks() {
        this.playSound('spark');
        for (let i = 0; i < 20; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            
            // Random direction
            const dx = (Math.random() - 0.5) * 300 + 'px';
            const dy = (Math.random() - 0.5) * 300 + 'px';
            
            spark.style.setProperty('--dx', dx);
            spark.style.setProperty('--dy', dy);
            spark.style.left = '50%';
            spark.style.top = '50%';
            spark.style.animation = `spark-burst ${0.5 + Math.random()}s forwards`;

            this.particleContainer.appendChild(spark);
            setTimeout(() => spark.remove(), 1000);
        }
    }

    updateUI() {
        this.playerScoreEl.textContent = this.state.playerScore;
        this.cpuScoreEl.textContent = this.state.cpuScore;
        
        // Update Streak Display
        if (this.state.streak > 1) {
            this.streakEl.textContent = `X${this.state.streak}`;
            this.streakEl.classList.remove('hidden');
        } else {
            this.streakEl.classList.add('hidden');
        }
    }

    toggleControls(enable) {
        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.disabled = !enable;
        });
    }

    checkGameOver() {
        if (this.state.playerScore >= 3 || this.state.cpuScore >= 3) {
            this.state.isGameOver = true;
            this.modal.classList.remove('hidden');
            const winner = this.state.playerScore >= 3 ? 'PLAYER' : 'CPU';
            document.getElementById('modal-title').textContent = `${winner} WINS!`;
            document.getElementById('modal-message').textContent = `Final Score: ${this.state.playerScore} - ${this.state.cpuScore}`;
            this.resetBtn.classList.remove('hidden');
        }
    }

    resetGame() {
        this.state.playerScore = 0;
        this.state.cpuScore = 0;
        this.state.streak = 0;
        this.state.isGameOver = false;
        this.updateUI();
        this.playerHand.textContent = '?';
        this.cpuHand.textContent = '?';
        this.statusText.textContent = 'CHOOSE YOUR WEAPON';
        this.statusText.style.color = 'white';
        this.modal.classList.add('hidden');
        this.resetBtn.classList.add('hidden');
        this.startScreen.classList.remove('hidden');
        this.toggleControls(false);
    }

    playAgain() {
        this.state.playerScore = 0;
        this.state.cpuScore = 0;
        this.state.streak = 0;
        this.state.isGameOver = false;
        this.updateUI();
        this.playerHand.textContent = '?';
        this.cpuHand.textContent = '?';
        this.statusText.textContent = 'CHOOSE YOUR WEAPON';
        this.statusText.style.color = 'white';
        this.resetBtn.classList.add('hidden');
        this.toggleControls(true);
    }

    playSound(sound) {
        if (this.state.audioEnabled) {
            this.sfx[sound].play();
        }
    }

    animateScore(el) {
        el.classList.add('score-flash');
        setTimeout(() => el.classList.remove('score-flash'), 500);
    }
}

new RockPaperScissors();