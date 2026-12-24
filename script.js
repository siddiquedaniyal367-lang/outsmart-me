
// ===== MASCOT EYE TRACKING =====

const mascotEyes = document.querySelectorAll("#mascot .eye span");

document.addEventListener("mousemove", (event) => {

    mascotEyes.forEach((pupil) => {

        const eye = pupil.parentElement;
        const rect = eye.getBoundingClientRect();

        // Find the centre of each eye
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;

        // Direction towards the mouse
        const dx = event.clientX - eyeX;
        const dy = event.clientY - eyeY;

        const angle = Math.atan2(dy, dx);

        // Limit pupil movement
        const distance = Math.min(
            Math.hypot(dx, dy) / 25,
            3.5
        );

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        pupil.style.transform =
            `translate(${moveX}px, ${moveY}px)`;
    });

});

// ===== MASCOT EMOTIONS =====

const mascot = document.getElementById("mascot");

const reactions = [
    { button: "playBtn", emotion: "nervous" },
    { button: "levelsBtn", emotion: "confused" },
    { button: "settingsBtn", emotion: "annoyed" }
];

reactions.forEach(({ button, emotion }) => {
    const element = document.getElementById(button);

    element.addEventListener("mouseenter", () => {
        mascot.classList.remove(
            "nervous",
            "confused",
            "annoyed"
        );

        mascot.classList.add(emotion);
    });

    element.addEventListener("mouseleave", () => {
        mascot.classList.remove(emotion);
    });
});

// =====================================
// OUTSMART ME - GAME ENGINE
// =====================================

const menu = document.getElementById("menu");
const game = document.getElementById("game");

const playBtn = document.getElementById("playBtn");
const levelsBtn = document.getElementById("levelsBtn");
const settingsBtn = document.getElementById("settingsBtn");

const hintBtn = document.getElementById("hintBtn");
const restartBtn = document.getElementById("restartBtn");
const homeBtn = document.getElementById("homeBtn");

const canvas = document.getElementById("arena");
const ctx = canvas.getContext("2d");

const levelTitle = document.getElementById("levelTitle");
const dialogue = document.getElementById("dialogue");

let currentLevel = 0;
let shakeUsed = false;
let levelWon = false;

// Start game
playBtn.addEventListener("click", () => {
    initAudio();
    soundClick();
    startLevel(0);
});

levelsBtn.addEventListener("click", () => {
    alert("Level 1 is currently unlocked!");
});

settingsBtn.addEventListener("click", () => {
    alert("Settings are coming soon!");
});

function startLevel(index) {
    currentLevel = index;

    menu.hidden = true;
    game.hidden = false;

    resetLevel();
}

function resetLevel() {
    shakeUsed = false;
    levelWon = false;

    const level = LEVELS[currentLevel];

    levelTitle.textContent = `Level ${level.id}: ${level.title}`;
    dialogue.textContent = level.dialogue;

    drawGame();
}

// Draw the game
function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#faf7ed";
    ctx.fillRect(0, 0, 900, 500);

    // Notebook lines
    ctx.strokeStyle = "#c5d4e5";
    ctx.lineWidth = 1;

    for (let y = 35; y < 500; y += 35) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(900, y);
        ctx.stroke();
    }

    // Floor
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, 430);
    ctx.lineTo(870, 430);
    ctx.stroke();

    // Exit door
    ctx.fillStyle = "#d9c49a";
    ctx.fillRect(765, 260, 85, 170);

    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;
    ctx.strokeRect(765, 260, 85, 170);

    ctx.fillStyle = "#222";
    ctx.beginPath();
    ctx.arc(830, 345, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#222";
    ctx.font = "bold 18px Comic Sans MS";
    ctx.fillText("EXIT", 782, 245);

    // Bodybuilder
    drawBodybuilder();

    // Protein shake
    if (!shakeUsed) {
        drawShake(160, 350);
    } else {
        ctx.fillStyle = "#222";
        ctx.font = "bold 17px Comic Sans MS";
        ctx.fillText("BRUNO IS DISTRACTED!", 320, 120);
    }

    // Instructions
    ctx.fillStyle = "#222";
    ctx.font = "bold 17px Comic Sans MS";

    if (!shakeUsed) {
        ctx.fillText("Find a way past Bruno...", 330, 470);
    } else {
        ctx.fillText("QUICK! GET TO THE EXIT!", 330, 470);
    }
}

// Draw opponent
function drawBodybuilder() {
    ctx.save();

    ctx.strokeStyle = "#222";
    ctx.fillStyle = "#f1b98b";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";

    // Head
    ctx.beginPath();
    ctx.arc(480, 160, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hair
    ctx.beginPath();
    ctx.moveTo(450, 135);
    ctx.lineTo(470, 112);
    ctx.lineTo(500, 120);
    ctx.stroke();

    // Eyes
    ctx.fillStyle = "#222";
    ctx.beginPath();
    ctx.arc(468, 155, 4, 0, Math.PI * 2);
    ctx.arc(492, 155, 4, 0, Math.PI * 2);
    ctx.fill();

    // Angry mouth
    ctx.beginPath();
    ctx.moveTo(468, 178);
    ctx.lineTo(492, 178);
    ctx.stroke();

    // Muscular body
    ctx.fillStyle = "#e5a477";
    ctx.beginPath();
    ctx.ellipse(480, 270, 65, 85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Arms
    ctx.lineWidth = 24;

    ctx.beginPath();
    ctx.moveTo(430, 220);
    ctx.lineTo(365, 290);
    ctx.lineTo(380, 350);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(530, 220);
    ctx.lineTo(595, 290);
    ctx.lineTo(580, 350);
    ctx.stroke();

    // Legs
    ctx.lineWidth = 27;

    ctx.beginPath();
    ctx.moveTo(450, 340);
    ctx.lineTo(440, 420);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(510, 340);
    ctx.lineTo(520, 420);
    ctx.stroke();

    // Label
    ctx.fillStyle = "#222";
    ctx.font = "bold 20px Comic Sans MS";
    ctx.fillText("BIG BRUNO", 425, 85);

    ctx.restore();
}

// Draw protein shake
function drawShake(x, y) {
    ctx.save();

    ctx.fillStyle = "#f4d35e";
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.roundRect(x, y, 45, 65, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#222";
    ctx.fillRect(x + 8, y - 8, 29, 9);

    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Comic Sans MS";
    ctx.fillText("PRO", x + 7, y + 38);

    ctx.restore();
}

// Handle clicks
canvas.addEventListener("click", (event) => {
    if (levelWon) return;

    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    // Click protein shake
    if (!shakeUsed &&
        x >= 145 && x <= 220 &&
        y >= 330 && y <= 425) {

        shakeUsed = true;
        soundPickup();

        dialogue.textContent =
            "BRUNO: OOOH! MY FAVOURITE PROTEIN SHAKE!";

        drawGame();
        return;
    }

    // Click exit after distraction
    if (shakeUsed &&
        x >= 750 && x <= 870 &&
        y >= 250 && y <= 440) {

        winLevel();
        return;
    }

 if (!shakeUsed) {
    soundWrong();

    dialogue.textContent =
        "BRUNO: HA! YOU CAN'T GET PAST ME!";
}
});

// Win condition

function winLevel() {
    levelWon = true;

    soundWin();

    dialogue.textContent =
        "BRUNO: WAIT... WHERE DID YOU GO?!";

    document.getElementById("victoryScreen").hidden = false;
}


// ===== OUTSMART ME SOUND ENGINE =====

let audioContext;

function initAudio() {
    if (!audioContext) {
        audioContext = new AudioContext();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playSound(frequency, duration = 0.15) {
    initAudio();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.06, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

// Sound effects
function soundClick() {
    playSound(420, 0.08);
}

function soundPickup() {
    playSound(520, 0.12);
    setTimeout(() => playSound(780, 0.15), 100);
}

function soundWrong() {
    playSound(180, 0.2);
}

function soundWin() {
    playSound(523, 0.2);
    setTimeout(() => playSound(659, 0.2), 160);
    setTimeout(() => playSound(784, 0.3), 320);
}
document.getElementById("retryBtn").addEventListener("click", () => {
    document.getElementById("victoryScreen").hidden = true;
    soundClick();
    resetLevel();
});

document.getElementById("victoryHomeBtn").addEventListener("click", () => {
    document.getElementById("victoryScreen").hidden = true;
    soundClick();

    game.hidden = true;
    menu.hidden = false;
})
