/* ============================================
   SURPRISE WEBSITE - SCRIPT
   Interactive Logic | Animations | Sound Effects
   ============================================ */

// ============================================
// CONFIGURATION & DATA
// ============================================

const FRIEND_NAME = "ROHITH PANDI";
const YOUR_NAME = "ARCHANA";

// Emotion cards data
const emotionCards = [
    { emoji: "😂", label: "Funny",    color: "#FFD93D" },
    { emoji: "❤️", label: "Love",     color: "#FF6B9D" },
    { emoji: "🤗", label: "Care",     color: "#FF8E53" },
    { emoji: "🥺", label: "Missing You", color: "#A78BFA" },
    { emoji: "😡", label: "Angry",    color: "#EF4444" },
    { emoji: "😎", label: "Friendship", color: "#60A5FA" },
    { emoji: "🥹", label: "Emotional", color: "#F472B6" },
    { emoji: "💯", label: "Trust",    color: "#34D399" },
    { emoji: "🎉", label: "Happiness", color: "#FBBF24" },
    { emoji: "💪", label: "Support",  color: "#F97316" },
    { emoji: "🤝", label: "Respect",  color: "#818CF8" },
    { emoji: "🌍", label: "Forever Friend", color: "#2DD4BF" }
];

// 48 funny/emotional/caring questions
const questions = [
    "Will you always be my best friend? 🥺",
    "Do you trust me with your life? 😤",
    "Will you buy me food someday? 🍕",
    "Will you protect me from zombies? 🧟",
    "Will you listen to my problems even at 3 AM? 🌙",
    "Will you reply to my messages instantly? 📱",
    "Will you never forget me? 💭",
    "Will you stay with me in difficult times? 🤝",
    "Who is your favorite best friend? Be honest! 🤔",
    "Will you make me smile forever? 😊",
    "Will you always answer my calls? 📞",
    "Will you remember me even after 50 years? 👴",
    "Would you choose me for one last road trip? 🚗",
    "Will you support my wildest dreams? ✨",
    "Will you laugh at my silly jokes even when they're terrible? 😂",
    "Will you forgive me if I annoy you? (I will) 😜",
    "Will you celebrate my success like it's yours? 🎊",
    "Will you stand beside me when everyone leaves? 🫂",
    "Will you always call me \"bestie\"? 📛",
    "Will you share your fries with me? 🍟",
    "Would you take a bullet for me? (Dramatic, I know) 💥",
    "Will you fight a ghost for me? 👻",
    "Will you roast me but also defend me? ⚔️",
    "Will you sing in the shower thinking of me? 🚿",
    "Will you watch my favorite show even if it's boring? 📺",
    "Will you pretend to like my cooking? 🍳",
    "Will you be my emergency contact forever? 🆘",
    "Will you hide snacks for me? 🍪",
    "Will you drag me out of bed when I'm lazy? 🛏️",
    "Will you always hype me up? 💅",
    "Will you never let me do stupid things alone? 🤦",
    "Will you keep our embarrassing photos secret? 📸",
    "Will you make fun of me lovingly? 🥰",
    "Will you stay my friend even if I become famous? ⭐",
    "Will you always be real with me? No filter! 🎭",
    "Will you take care of me when I'm sick? 🤒",
    "Will you plan the best birthday surprises? 🎂",
    "Will you forgive me when I'm wrong but too proud to admit it? 😅",
    "Will you love me even when I'm being a complete mess? 🫠",
    "Will you always choose me first for team projects? 🏆",
    "Will you save the last slice of pizza for me? 🍕",
    "Will you always be my partner in crime? 🔥",
    "Will you make sure I eat when I'm stressed? 🍜",
    "Will you listen to me rant about the same thing 100 times? 🔄",
    "Will you remind me how awesome I am when I forget? 💎",
    "Will you always have my back no matter what? 🛡️",
    "Will you grow old with me as best friends? 👫",
    "Will you be my friend till the end of time? ⏳"
];

// YES response messages
const yesMessages = [
    "I knew it 😂❤️",
    "That's why you're my favorite idiot ❤️",
    "You made " + YOUR_NAME + " happy 🥹❤️",
    "See? I knew you'd say that! 🤗💙",
    "Best friend of the century! 🏆❤️",
    "Now I'm smiling like crazy! 😊✨",
    "You just made my whole day! 🌟❤️",
    "I'm not crying, you're crying! 😭❤️",
    "That's the sweetest thing ever! 🥰",
    "You're stuck with me forever now! 🔒❤️",
    "ARCHANA is blushing rn! 🙈❤️",
    "Best answer ever! Gold star! ⭐",
    "You're the best, don't let anyone tell you otherwise! 💪❤️",
    "My heart is so full right now! 🥹💙",
    "Promise locked! No takebacks! 🤝❤️",
    "I'm literally jumping with joy! 🎉💙",
    "You just unlocked ARCHANA's happy tears! 😢❤️",
    "Now I want to hug you! Virtual hug incoming! 🤗💙",
    "This is why we're best friends forever! 🌍❤️",
    "You passed the best friend test! 📝✨"
];

// NO response messages (funny punishment dialogues)
const noMessages = [
    { emoji: "😡", text: "Arey...\nNo enti ra?!\n\nPunishment ready 😂" },
    { emoji: "😤", text: "Excuse me?!\nNO?!\n\nYou think you can escape? 😏" },
    { emoji: "🙅", text: "Wrong answer!\nTry again right now! 😂" },
    { emoji: "💀", text: "Our friendship is shaking! 💀\n\nTry again! 😂" },
    { emoji: "👀", text: "I saw that.\nI heard that.\nNo is NOT an option! 😡" },
    { emoji: "🔄", text: "One more chance.\nDon't mess it up! 😏" },
    { emoji: "📝", text: "Friendship exam: FAILED! 📉\nRetake it! 😂" },
    { emoji: "🧐", text: "Think carefully...\nReally carefully... 😤" },
    { emoji: "🙃", text: "Oh really? Let me remind you...\nI know where you live! 😂" },
    { emoji: "💅", text: "Cute try!\nBut no. Try again! 💅" },
    { emoji: "🎭", text: "Drama queen/king! 😂\nNow say YES!" },
    { emoji: "🚨", text: "ALERT! ALERT!\nWrong button pressed! 😂" },
    { emoji: "🏴", text: "You cannot escape this friendship! 🏴‍☠️\nSay YES! 😂" },
    { emoji: "😤", text: "Bruh...\nReally? 😑\n\nTRY AGAIN! 😂" },
    { emoji: "⚡", text: "The no button is BROKEN!\nOnly YES works! ⚡😂" }
];

// Track state
let currentQuestionIndex = 0;
let answeredCards = new Set();
let noClickCount = 0;
let titleTapCount = 0;
let noMessageIndex = 0;
let surprisePopupTimer = null;
let musicPlaying = false;
let bgMusic = null;

// ============================================
// AUDIO CONTEXT (Sound Effects - No external files needed)
// ============================================

let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
}

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

        gainNode.gain.setValueAtTime(volume, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        // Audio not supported, silently fail
    }
}

function playClickSound() {
    playTone(800, 0.1, 'sine', 0.2);
}

function playYesSound() {
    playTone(523, 0.15, 'sine', 0.3);
    setTimeout(() => playTone(659, 0.15, 'sine', 0.3), 100);
    setTimeout(() => playTone(784, 0.3, 'sine', 0.3), 200);
}

function playNoSound() {
    playTone(300, 0.2, 'square', 0.15);
    setTimeout(() => playTone(200, 0.3, 'square', 0.15), 150);
}

function playSurpriseSound() {
    [523, 587, 659, 698, 784, 880, 988, 1047].forEach((freq, i) => {
        setTimeout(() => playTone(freq, 0.2, 'sine', 0.2), i * 80);
    });
}

// ============================================
// BACKGROUND MUSIC (Generated with Web Audio API)
// ============================================

function createBackgroundMusic() {
    try {
        const ctx = getAudioContext();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
        masterGain.connect(ctx.destination);

        // Simple melody loop
        const notes = [262, 294, 330, 349, 392, 349, 330, 294, 262, 330, 392, 440, 392, 330, 294, 262];
        const noteLength = 0.6;

        function playLoop() {
            if (!musicPlaying) return;
            notes.forEach((freq, i) => {
                if (!musicPlaying) return;
                setTimeout(() => {
                    if (!musicPlaying) return;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, ctx.currentTime);
                    gain.gain.setValueAtTime(0.15, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + noteLength);
                    osc.connect(gain);
                    gain.connect(masterGain);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + noteLength);
                }, i * noteLength * 1000);
            });
            setTimeout(() => {
                if (musicPlaying) playLoop();
            }, notes.length * noteLength * 1000);
        }

        playLoop();
        bgMusic = masterGain;
    } catch (e) {
        // Audio not supported
    }
}

function toggleMusic() {
    musicPlaying = !musicPlaying;
    const btn = document.getElementById('music-toggle');

    if (musicPlaying) {
        btn.textContent = '🔊';
        btn.classList.add('playing');
        createBackgroundMusic();
    } else {
        btn.textContent = '🔇';
        btn.classList.remove('playing');
        if (bgMusic) {
            bgMusic.gain.setValueAtTime(0, getAudioContext().currentTime);
        }
    }
}

// ============================================
// FLOATING PARTICLES
// ============================================

function createParticles() {
    const container = document.getElementById('particles-container');
    const symbols = ['❤️', '💙', '⭐', '✨', '🌟', '💖', '💫', '🎉', '🎊', '🦋'];

    function spawnParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
        particle.style.animationDuration = (6 + Math.random() * 8) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) particle.remove();
        }, 16000);
    }

    // Initial burst
    for (let i = 0; i < 15; i++) {
        setTimeout(() => spawnParticle(), i * 200);
    }

    // Continuous spawning
    setInterval(spawnParticle, 800);
}

// ============================================
// CONFETTI
// ============================================

function spawnConfetti(count = 60) {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b9d', '#c44dff', '#4d79ff', '#ffd700', '#ff3366', '#34D399', '#F97316'];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2 + Math.random() * 3) + 's';
        piece.style.animationDelay = Math.random() * 1.5 + 's';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.width = (6 + Math.random() * 10) + 'px';
        piece.style.height = (6 + Math.random() * 10) + 'px';
        container.appendChild(piece);

        setTimeout(() => {
            if (piece.parentNode) piece.remove();
        }, 6000);
    }
}

// ============================================
// EMOJI RAIN
// ============================================

function startEmojiRain(duration = 3000) {
    const container = document.getElementById('emoji-rain-container');
    const emojis = ['❤️', '💙', '😂', '🥺', '🤗', '⭐', '🎉', '🥳', '💖', '✨'];
    const interval = setInterval(() => {
        const emoji = document.createElement('div');
        emoji.className = 'emoji-rain-item';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDuration = (2 + Math.random() * 2) + 's';
        container.appendChild(emoji);

        setTimeout(() => {
            if (emoji.parentNode) emoji.remove();
        }, 5000);
    }, 100);

    setTimeout(() => clearInterval(interval), duration);
}

// ============================================
// FIREWORKS
// ============================================

function createFireworks() {
    const container = document.getElementById('fireworks-container');
    const colors = ['#ff6b9d', '#c44dff', '#4d79ff', '#ffd700', '#ff3366', '#34D399', '#F97316', '#FBBF24'];

    function createBurst() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.6;
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework';
            const angle = (i / particleCount) * Math.PI * 2;
            const velocity = 60 + Math.random() * 80;
            const color = colors[Math.floor(Math.random() * colors.length)];

            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = color;
            particle.style.boxShadow = `0 0 6px ${color}`;
            particle.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px)`;
            particle.style.animationDuration = (1 + Math.random() * 0.5) + 's';

            container.appendChild(particle);
            setTimeout(() => {
                if (particle.parentNode) particle.remove();
            }, 2000);
        }
    }

    // Multiple bursts
    createBurst();
    setTimeout(createBurst, 300);
    setTimeout(createBurst, 700);
    setTimeout(createBurst, 1200);
    setTimeout(createBurst, 1800);
}

// ============================================
// HEARTS EXPLOSION (for YES answers)
// ============================================

function heartsExplosion() {
    const container = document.getElementById('yes-hearts');
    container.innerHTML = '';
    const hearts = ['❤️', '💙', '💖', '💕', '💗', '💘', '💝', '✨', '🥰'];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = (20 + Math.random() * 60) + '%';
        heart.style.top = (30 + Math.random() * 40) + '%';
        heart.style.animationDelay = (Math.random() * 0.5) + 's';
        heart.style.animationDuration = (1.5 + Math.random() * 1) + 's';
        heart.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
        container.appendChild(heart);
    }

    setTimeout(() => { container.innerHTML = ''; }, 3000);
}

// ============================================
// SCREEN NAVIGATION
// ============================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
    }
}

// ============================================
// TYPING ANIMATION
// ============================================

function startTypingAnimation(text, elementId, callback) {
    const element = document.getElementById(elementId);
    element.textContent = '';
    let i = 0;

    function typeChar() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeChar, 50 + Math.random() * 30);
        } else {
            if (callback) callback();
        }
    }

    typeChar();
}

// ============================================
// BUILD EMOTION CARDS
// ============================================

function buildCards() {
    const grid = document.getElementById('cards-grid');
    grid.innerHTML = '';

    emotionCards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'emotion-card' + (answeredCards.has(index) ? ' answered' : '');
        cardEl.innerHTML = `
            <span class="card-emoji">${card.emoji}</span>
            <span class="card-label">${card.label}</span>
        `;

        if (!answeredCards.has(index)) {
            cardEl.addEventListener('click', () => {
                playClickSound();
                openQuestion(index);
            });
        }

        grid.appendChild(cardEl);
    });
}

// ============================================
// OPEN QUESTION
// ============================================

function openQuestion(cardIndex) {
    currentQuestionIndex = cardIndex;
    noClickCount = 0;
    noMessageIndex = Math.floor(Math.random() * noMessages.length);

    // Pick a question based on card index (spread questions across cards)
    const qIndex = (cardIndex * 4 + Math.floor(Math.random() * 3)) % questions.length;
    currentQuestionIndex = qIndex;

    const emoji = emotionCards[cardIndex].emoji;
    document.getElementById('question-emoji').textContent = emoji;
    document.getElementById('question-text').textContent = questions[qIndex];

    showScreen('screen-question');
}

// ============================================
// UPDATE PROGRESS
// ============================================

function updateProgress() {
    const total = emotionCards.length;
    const answered = answeredCards.size;
    const percentage = (answered / total) * 100;

    document.getElementById('progress-bar').style.width = percentage + '%';
    document.getElementById('progress-text').textContent = `${answered}/${total} answered`;
}

// ============================================
// RANDOM SURPRISE POPUP
// ============================================

function scheduleSurprisePopup() {
    if (surprisePopupTimer) clearTimeout(surprisePopupTimer);

    const delay = 20000 + Math.random() * 40000; // 20-60 seconds
    surprisePopupTimer = setTimeout(() => {
        const popups = [
            "ARCHANA thinks you're amazing! 🌟",
            "ROHITH PANDI, you're one in a million! 💎",
            "Just a reminder: You're loved! ❤️",
            "ARCHANA is smiling because of you! 😊",
            "You make the world brighter! ✨",
            "Best friends forever, right? 🥺"
        ];

        const popup = document.getElementById('surprise-popup');
        popup.querySelector('.surprise-popup-text').textContent =
            popups[Math.floor(Math.random() * popups.length)];
        popup.classList.remove('hidden');
        playSurpriseSound();

        scheduleSurprisePopup();
    }, delay);
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // === Loading Screen ===
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        createParticles();
        scheduleSurprisePopup();
    }, 2500);

    // === Music Toggle ===
    document.getElementById('music-toggle').addEventListener('click', () => {
        playClickSound();
        toggleMusic();
    });

    // === Main Title Easter Egg ===
    document.getElementById('main-title').addEventListener('click', () => {
        titleTapCount++;
        const counter = document.getElementById('easter-egg-counter');

        if (titleTapCount >= 2) {
            counter.classList.remove('hidden');
        }

        document.getElementById('tap-count').textContent = titleTapCount;

        if (titleTapCount >= 5) {
            titleTapCount = 0;
            counter.classList.add('hidden');
            showScreen('screen-easter-egg');
            spawnConfetti(80);
            startEmojiRain(3000);
            playSurpriseSound();
        }
    });

    // === Open Surprise Button ===
    document.getElementById('open-surprise-btn').addEventListener('click', () => {
        playClickSound();
        spawnConfetti(40);

        setTimeout(() => {
            showScreen('screen-typing');

            const typingMsg = `Hey idiot 😌❤️\nNuvvu naa best friend.\nNinnu konchem tease cheyyali anipinchindi.\nSo ready avvu 😂❤️`;

            startTypingAnimation(typingMsg, 'typing-text', () => {
                document.getElementById('typing-next-btn').classList.remove('hidden');
            });
        }, 600);
    });

    // === Typing Next Button ===
    document.getElementById('typing-next-btn').addEventListener('click', () => {
        playClickSound();
        showScreen('screen-cards');
        buildCards();
        updateProgress();
    });

    // === YES Button ===
    document.getElementById('btn-yes').addEventListener('click', () => {
        playYesSound();
        heartsExplosion();
        spawnConfetti(30);
        startEmojiRain(2000);

        const msg = yesMessages[Math.floor(Math.random() * yesMessages.length)];
        document.getElementById('yes-text').textContent = msg;

        showScreen('screen-yes');
    });

    // === NO Button ===
    document.getElementById('btn-no').addEventListener('click', () => {
        playNoSound();
        noClickCount++;

        const noData = noMessages[noMessageIndex % noMessages.length];
        noMessageIndex++;

        document.getElementById('no-emoji').textContent = noData.emoji;
        document.getElementById('no-text').textContent = noData.text;

        showScreen('screen-no');
    });

    // === Try Again Button ===
    document.getElementById('try-again-btn').addEventListener('click', () => {
        playClickSound();
        // Animate the NO button when returning
        showScreen('screen-question');
        const noBtn = document.getElementById('btn-no');
        noBtn.classList.add('moving');
        setTimeout(() => noBtn.classList.remove('moving'), 500);
    });

    // === YES Next Button ===
    document.getElementById('yes-next-btn').addEventListener('click', () => {
        playClickSound();

        // Mark the card as answered
        answeredCards.add(currentQuestionIndex % emotionCards.length);
        updateProgress();

        // Check if all cards are answered
        if (answeredCards.size >= emotionCards.length) {
            // Final surprise!
            setTimeout(() => {
                showScreen('screen-final');
                createFireworks();
                spawnConfetti(100);
                startEmojiRain(5000);
                playSurpriseSound();
            }, 500);
        } else {
            showScreen('screen-cards');
            buildCards();
        }
    });

    // === Back to Cards ===
    document.getElementById('back-to-cards').addEventListener('click', () => {
        playClickSound();
        showScreen('screen-cards');
        buildCards();
    });

    // === Close Easter Egg ===
    document.getElementById('close-easter-egg').addEventListener('click', () => {
        playClickSound();
        showScreen('screen-welcome');
        document.getElementById('easter-egg-counter').classList.add('hidden');
    });

    // === Close Surprise Popup ===
    document.getElementById('close-surprise-popup').addEventListener('click', () => {
        playClickSound();
        document.getElementById('surprise-popup').classList.add('hidden');
    });
});
