
const music = document.getElementById("birthdayMusic");
const playBtn = document.getElementById("playBtn");

let isPlaying = false;

// Opening birthday
function openBirthday() {
    document.getElementById("opening").style.display = "none";

    const main = document.getElementById("main-content");
    main.classList.remove("hidden");

    // Coba autoplay musik
    music.play()
        .then(() => {
            isPlaying = true;
            playBtn.innerHTML = "⏸";
        })
        .catch(() => {
            isPlaying = false;
            playBtn.innerHTML = "▶";
        });

    createHearts();
}

// Play dan Pause
function toggleMusic() {
    if (isPlaying) {
        music.pause();
        playBtn.innerHTML = "▶";
        isPlaying = false;
    } else {
        music.play()
            .then(() => {
                playBtn.innerHTML = "⏸";
                isPlaying = true;
            })
            .catch(error => {
                console.log("Musik tidak bisa diputar:", error);
            });
    }
}

// Sinkronisasi tombol dengan audio
music.addEventListener("pause", () => {
    isPlaying = false;
    playBtn.innerHTML = "▶";
});

music.addEventListener("play", () => {
    isPlaying = true;
    playBtn.innerHTML = "⏸";
});

// Floating hearts
function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = ["💙", "🤍", "✨", "🦋", "💕"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);

    }, 700);
}
