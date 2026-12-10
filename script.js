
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
