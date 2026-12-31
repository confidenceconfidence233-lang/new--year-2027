// CONFIDENCE'S NEW YEAR 2027 WEBSITE

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


// FIREWORKS

function createFirework(x, y) {

    const colors = [
        "#d4af37",
        "#fff1a8",
        "#ffffff",
        "#f9e7a5",
        "#b8860b"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 75; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: Math.random() * 2.5 + 1,
            color
        });

    }
}


function animateFireworks() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;
        particle.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;
        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// AUTOMATIC FIREWORKS

setInterval(() => {

    createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.65
    );

}, 2500);


// CONFETTI

function createConfetti() {

    const confettiColors = [
        "#d4af37",
        "#fff1a8",
        "#ffffff"
    ];

    for (let i = 0; i < 120; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";

        confetti.style.width = Math.random() * 8 + 4 + "px";
        confetti.style.height = Math.random() * 12 + 5 + "px";

        confetti.style.background =
            confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];

        confetti.style.zIndex = "15";
        confetti.style.pointerEvents = "none";

        confetti.style.borderRadius = "2px";

        document.body.appendChild(confetti);

        const duration = Math.random() * 4000 + 3000;

        const animation = confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                    opacity: 0.2
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        animation.onfinish = () => confetti.remove();

    }

}


// CELEBRATION BUTTON

const celebrateBtn = document.getElementById("celebrateBtn");

celebrateBtn.addEventListener("click", () => {

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight * 0.6
            );

        }, i * 200);

    }

    createConfetti();

    celebrateBtn.textContent = "2027 IS OUR YEAR! ✨";

});


// CLICK ANYWHERE FOR FIREWORKS

document.addEventListener("click", (event) => {

    if (
        event.target.tagName !== "BUTTON" &&
        event.target.tagName !== "A"
    ) {

        createFirework(event.clientX, event.clientY);

    }

});


// FEMALE VOICE GREETING

function speakGreeting() {

    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support voice greetings.");
        return Promise.resolve();
    }

    return new Promise((resolve) => {

        window.speechSynthesis.cancel();

        const greeting = new SpeechSynthesisUtterance(
            "Hi there! Welcome to Happy New Year! " +
            "Welcome to 2027, a year of no limits! " +
            "A brand-new chapter, fresh beginnings, bigger dreams " +
            "and endless possibilities. " +
            "May this year bring you happiness, success, peace, love " +
            "and unlimited blessings. " +
            "This beautiful celebration website was proudly created " +
            "by Confidence, a new star on TikTok. " +
            "Thank you for celebrating with me. Happy New Year!"
        );

        const voices = window.speechSynthesis.getVoices();

        const femaleVoice = voices.find(voice =>
            /female|zira|samantha|karen|susan|victoria|google uk english female/i.test(voice.name)
        );

        const englishVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith("en")
        );

        greeting.voice = femaleVoice || englishVoice || null;
        greeting.rate = 0.9;
        greeting.pitch = 1.15;
        greeting.volume = 1;

        greeting.onend = resolve;
        greeting.onerror = resolve;

        window.speechSynthesis.speak(greeting);

    });

}


// BACKGROUND MUSIC

let audioContext;
let musicPlaying = false;
let musicTimer;
let noteIndex = 0;

const musicBtn = document.getElementById("musicBtn");

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50,
    880.00, 783.99, 659.25, 523.25
];

function playNote(frequency) {

    if (!audioContext || !musicPlaying) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.06,
        audioContext.currentTime + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.7
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.75);

}

function startPiano() {

    clearInterval(musicTimer);

    musicTimer = setInterval(() => {

        playNote(melody[noteIndex]);

        noteIndex = (noteIndex + 1) % melody.length;

    }, 450);

}


// CELEBRATION SOUND EFFECTS

function playCelebrationSound() {

    if (!audioContext) return;

    const duration = 1.2;

    const buffer = audioContext.createBuffer(
        1,
        audioContext.sampleRate * duration,
        audioContext.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {

        data[i] = (Math.random() * 2 - 1) *
            Math.pow(1 - i / data.length, 2);

    }

    const source = audioContext.createBufferSource();
    const gain = audioContext.createGain();

    source.buffer = buffer;

    gain.gain.value = 0.08;

    source.connect(gain);
    gain.connect(audioContext.destination);

    source.start();

}


// PLAY AND PAUSE

musicBtn.addEventListener("click", async () => {

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!audioContext) {
        audioContext = new AudioContext();
    }

    await audioContext.resume();

    if (musicPlaying) {

        musicPlaying = false;

        clearInterval(musicTimer);

        window.speechSynthesis.cancel();

        musicBtn.textContent = "♫ Play Celebration";

    } else {

        musicPlaying = true;

        musicBtn.textContent = "♫ Pause Celebration";

        await speakGreeting();

        if (musicPlaying) {

            startPiano();

            playCelebrationSound();

        }

    }

});


// SHARE WEBSITE

const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click", async () => {

    const shareData = {

        title: "Welcome to 2027!",
        text: "2027 — A Year of No Limits! ✨ Happy New Year from Confidence!",
        url: window.location.href

    };

    if (navigator.share) {

        try {

            await navigator.share(shareData);

        } catch (error) {

            console.log("Sharing cancelled.");

        }

    } else {

        try {

            await navigator.clipboard.writeText(
                shareData.text + " " + shareData.url
            );

            alert("Your celebration link has been copied!");

        } catch (error) {

            alert("Copy the website address from your browser.");

        }

    }

});


// WELCOME MESSAGE

console.log("Welcome to 2027!");
console.log("A Year of No Limits!");
console.log("Website proudly created by Confidence ❤️");