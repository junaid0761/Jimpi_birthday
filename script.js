
// =====================================
// 1. OPEN BIRTHDAY LETTER
// =====================================

const openLetter = document.getElementById('openLetter');
const letter = document.getElementById('letter');

if (openLetter && letter) {
    openLetter.addEventListener('click', () => {
        letter.scrollIntoView({ behavior: 'smooth' });
    });
}


// =====================================
// 2. WELCOME SCREEN & GIFT BOX
// =====================================

const welcomeScreen = document.getElementById('welcomeScreen');
const birthdayReveal = document.getElementById('birthdayReveal');
const giftBox = document.getElementById('giftBox');
const balloonLayer = document.getElementById('balloonLayer');
const enterWebsite = document.getElementById('enterWebsite');
const mainContent = document.getElementById('mainContent');

if (giftBox) {
    giftBox.addEventListener('click', () => {

        welcomeScreen.classList.add('hide');

        birthdayReveal.classList.add('show');
        birthdayReveal.setAttribute('aria-hidden', 'false');

        launchBalloons();
    });
}


// =====================================
// 3. BALLOON ANIMATION
// =====================================

function launchBalloons() {

    if (!balloonLayer) return;

    balloonLayer.innerHTML = '';

    const colors = [
        '#f06b91',
        '#f5b6c8',
        '#e9a64d',
        '#9bc9c2',
        '#b69bd8',
        '#ef8d72'
    ];

    for (let i = 0; i < 26; i++) {

        const balloon = document.createElement('span');

        balloon.className = 'balloon';

        balloon.style.left = `${Math.random() * 100}%`;

        balloon.style.background = colors[i % colors.length];

        balloon.style.setProperty(
            '--balloon-color',
            colors[i % colors.length]
        );

        balloon.style.setProperty(
            '--duration',
            `${4 + Math.random() * 3}s`
        );

        balloon.style.animationDelay =
            `${Math.random() * 1.2}s`;

        balloonLayer.appendChild(balloon);

        balloon.addEventListener('animationend', () => {
            balloon.remove();
        });
    }
}


// =====================================
// 4. ENTER MAIN BIRTHDAY WEBSITE
// =====================================

if (enterWebsite) {

    enterWebsite.addEventListener('click', () => {

        birthdayReveal.classList.remove('show');

        birthdayReveal.setAttribute('aria-hidden', 'true');

        mainContent.classList.add('visible');

        const topbar = document.querySelector('.topbar');

        if (topbar) {
            topbar.style.display = 'flex';
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}


// =====================================
// 5. BACKGROUND MUSIC
// =====================================

const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

let musicWasPlaying = false;

if (music && musicToggle) {

    musicToggle.addEventListener('click', async () => {

        if (music.paused) {

            try {

                await music.play();

                musicToggle.innerHTML = '♫ <span>Pause</span>';

            } catch (error) {

                alert('Please check music/our-song.mp3');

            }

        } else {

            music.pause();

            musicToggle.innerHTML = '♫ <span>Music</span>';

        }

    });

}


// =====================================
// 6. THREE VIDEOS - ONLY ONE PLAYS
// =====================================

const allVideos = document.querySelectorAll('.video-card video');

allVideos.forEach((currentVideo) => {

    currentVideo.addEventListener('play', () => {

        // Pause other videos
        allVideos.forEach((otherVideo) => {

            if (otherVideo !== currentVideo) {
                otherVideo.pause();
            }

        });

        // Pause background music
        if (music && !music.paused) {

            musicWasPlaying = true;

            music.pause();

            if (musicToggle) {
                musicToggle.innerHTML = '♫ <span>Music</span>';
            }

        }

    });


    // Resume music when all videos are paused
    currentVideo.addEventListener('pause', () => {

        const anotherVideoPlaying = [...allVideos].some(
            video => video !== currentVideo && !video.paused
        );

        if (!anotherVideoPlaying && musicWasPlaying && music) {

            music.play()
                .then(() => {

                    musicWasPlaying = false;

                    if (musicToggle) {
                        musicToggle.innerHTML = '♫ <span>Pause</span>';
                    }

                })
                .catch(() => {
                    // Music can be restarted manually
                });

        }

    });

});


/* ===== JUNPI ROMANTIC ANIMATIONS ===== */

const romanticLayer = document.createElement("div");

romanticLayer.id = "romanticParticles";
romanticLayer.setAttribute("aria-hidden", "true");

document.body.appendChild(romanticLayer);

const romanticColors = [
    "#ff6b9d",
    "#f5b6c8",
    "#d9a7eb",
    "#ffb3c6",
    "#f4c2a1"
];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function createRomanticParticle() {

    if (reducedMotion.matches) return;

    const particle = document.createElement("span");

    const type = Math.random();

    if (type < 0.55) {

        // Floating Hearts
        particle.className = "floating-particle heart";

        particle.textContent =
            Math.random() > 0.5 ? "♥" : "♡";

    } else if (type < 0.85) {

        // Floating Balloons
        particle.className =
            "floating-particle romantic-balloon";

        particle.style.setProperty(
            "--balloon-color",
            romanticColors[
                Math.floor(Math.random() * romanticColors.length)
            ]
        );

    } else {

        // Floating Sparkles
        particle.className =
            "floating-particle sparkle";

        particle.textContent = "✦";

    }

    particle.style.left = `${Math.random() * 100}%`;

    particle.style.setProperty(
        "--particle-size",
        `${15 + Math.random() * 20}px`
    );

    particle.style.setProperty(
        "--drift",
        `${Math.random() * 120 - 60}px`
    );

    particle.style.animationDuration =
        `${14 + Math.random() * 6}s`;

    romanticLayer.appendChild(particle);

    particle.addEventListener("animationend", () => {
        particle.remove();
    });

    setTimeout(() => particle.remove(), 22000);
}


// START CONTINUOUS ANIMATIONS

let romanticInterval = null;

function startRomanticAnimations() {

    if (romanticInterval !== null) return;

    if (reducedMotion.matches) return;

    for (let i = 0; i < 3; i++) {

        setTimeout(createRomanticParticle, i * 200);

    }

 romanticInterval = setInterval(
    createRomanticParticle,
    2500
);

}

if (enterWebsite) {

    enterWebsite.addEventListener(
        "click",
        startRomanticAnimations
    );

}


// ===== SCROLL REVEAL ANIMATION =====

const revealElements = document.querySelectorAll(
    "#mainContent .section, .video-section, footer"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.05
        }
    );

    revealElements.forEach(element => {

        element.classList.add("scroll-reveal");

        revealObserver.observe(element);

    });

}
/* ===== BIRTHDAY DOUBLE SIDE CONFETTI BLAST ===== */

function birthdayBlast() {

    if (typeof confetti !== "function") return;

    const duration = 3500;
    const end = Date.now() + duration;

    const colors = [
        "#ff1493",
        "#ff69b4",
        "#ffd700",
        "#ff4500",
        "#9370db",
        "#00ced1"
    ];

    (function frame() {

        // Left side blast
        confetti({
            particleCount: 6,
            angle: 60,
            spread: 65,
            startVelocity: 55,
            origin: { x: 0, y: 0.8 },
            colors: colors,
            zIndex: 9999,
            disableForReducedMotion: true
        });

        // Right side blast
        confetti({
            particleCount: 6,
            angle: 120,
            spread: 65,
            startVelocity: 55,
            origin: { x: 1, y: 0.8 },
            colors: colors,
            zIndex: 9999,
            disableForReducedMotion: true
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();
}

if (giftBox) {
    giftBox.addEventListener("click", () => {
        setTimeout(birthdayBlast, 300);
    });
}
/* ===== MARRIAGE PROPOSAL FUNCTIONALITY ===== */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const proposalButtons =
    document.getElementById("proposalButtons");

const proposalError =
    document.getElementById("proposalError");

const proposalSuccess =
    document.getElementById("proposalSuccess");

let noAttempts = 0;

const funnyErrors = [

    "Error 404: NO option not found! 😂",

    "Oops! Wrong button, my love! 🙈",

    "Nice try, Jimpi! 😂",

    "System error: Too much love detected! ❤️",

    "Are you sure? Think again! 🥺",

    "This button is too shy! 💕",

    "Try the other button! 💍"

];

function moveNoButton(event) {

    if (event) {
        event.preventDefault();
    }

    noAttempts++;

    proposalError.textContent =
        funnyErrors[
            (noAttempts - 1) % funnyErrors.length
        ];

    noBtn.style.position = "absolute";

    const maxX = Math.max(
        0,
        proposalButtons.clientWidth - noBtn.offsetWidth
    );

    const maxY = Math.max(
        0,
        proposalButtons.clientHeight - noBtn.offsetHeight
    );

    const randomX = Math.random() * maxX;

    const randomY =
        65 + Math.random() * Math.max(0, maxY - 65);

    noBtn.style.left = `${randomX}px`;

    noBtn.style.top =
        `${Math.min(randomY, maxY)}px`;

}

// Desktop: Mouse approaches NO button

if (noBtn && proposalButtons && proposalError) {

    noBtn.addEventListener("mouseenter", moveNoButton);

    // Mobile: User touches NO button

    noBtn.addEventListener(
        "touchstart",
        moveNoButton,
        { passive: false }
    );

    noBtn.addEventListener("click", moveNoButton);

}


// ===== WHEN SHE CLICKS YES =====

if (yesBtn && proposalSuccess &&
    proposalButtons && proposalError) {

    yesBtn.addEventListener("click", () => {

        proposalButtons.style.display = "none";

        proposalError.style.display = "none";

        proposalSuccess.classList.add("show");

        proposalSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Confetti blast from both sides

        if (typeof birthdayBlast === "function") {
            birthdayBlast();
        }

    });

}
/* ===== FULL SCREEN PHOTO GALLERY ===== */

const galleryPhotos = document.querySelectorAll(".gallery img");

const photoViewer = document.getElementById("photoViewer");
const fullPhoto = document.getElementById("fullPhoto");
const closePhoto = document.getElementById("closePhoto");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const photoCounter = document.getElementById("photoCounter");

let currentPhotoIndex = 0;
let previousOverflow = "";
let lastPhoto = null;

function showFullPhoto(index) {

    if (!galleryPhotos.length) return;

    currentPhotoIndex =
        (index + galleryPhotos.length) % galleryPhotos.length;

    fullPhoto.src = galleryPhotos[currentPhotoIndex].src;
    fullPhoto.alt = galleryPhotos[currentPhotoIndex].alt;

    photoCounter.textContent =
        `${currentPhotoIndex + 1} / ${galleryPhotos.length}`;

    if (!photoViewer.classList.contains("active")) {
        previousOverflow = document.body.style.overflow;
        lastPhoto = document.activeElement;
    }

    photoViewer.classList.add("active");

    document.body.style.overflow = "hidden";

    closePhoto.focus({ preventScroll: true });
}

function closeFullPhoto() {

    photoViewer.classList.remove("active");

    document.body.style.overflow = previousOverflow;

    if (lastPhoto) {
        lastPhoto.focus({ preventScroll: true });
    }
}

galleryPhotos.forEach((photo, index) => {

    photo.tabIndex = 0;

    photo.addEventListener("click", () => {
        showFullPhoto(index);
    });

    photo.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showFullPhoto(index);
        }
    });

});

closePhoto.addEventListener("click", closeFullPhoto);

nextPhoto.addEventListener("click", () => {
    showFullPhoto(currentPhotoIndex + 1);
});

prevPhoto.addEventListener("click", () => {
    showFullPhoto(currentPhotoIndex - 1);
});

// Close by clicking outside the photo

photoViewer.addEventListener("click", (event) => {

    if (event.target === photoViewer) {
        closeFullPhoto();
    }

});

// Keyboard controls

document.addEventListener("keydown", (event) => {

    if (!photoViewer.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeFullPhoto();
    }

    if (event.key === "ArrowRight") {
        showFullPhoto(currentPhotoIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showFullPhoto(currentPhotoIndex - 1);
    }

});

// Mobile swipe controls

let photoTouchStart = 0;

fullPhoto.addEventListener("touchstart", (event) => {

    photoTouchStart = event.changedTouches[0].screenX;

}, { passive: true });

fullPhoto.addEventListener("touchend", (event) => {

    const difference =
        photoTouchStart - event.changedTouches[0].screenX;

    if (difference > 50) {
        showFullPhoto(currentPhotoIndex + 1);
    }

    if (difference < -50) {
        showFullPhoto(currentPhotoIndex - 1);
    }

}, { passive: true });