let envelopeOpened = false;
let isPlaying = false;

// 1. Fungsi Membuka Amplop, Memunculkan Love Besar, lalu Mulai Hujan Love, Bintang Kedip & Lagu
function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    const envelope = document.getElementById('stickerEnvelope');
    const overlay = document.getElementById('envelopeOverlay');
    const hint = document.getElementById('tapHint');

    envelope.classList.add('opened');
    hint.textContent = "Happy Birthday ♥";

    spawnBigFullScreenHearts(42);

    setTimeout(() => {
        overlay.classList.add('fade-out');
        document.body.classList.remove('locked');
        startBackgroundHeartRain(22);
        startBackgroundTwinkleStars(28);
        playMusicAfterEnvelope();
    }, 1850);
}

function spawnBigFullScreenHearts(count) {
    const container = document.getElementById('heartsContainer');
    const heartSymbols = ['❤', '♥'];
    const colors = ['#b51212', '#c9182b', '#8f0d18', '#d62839'];

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = heartSymbols[i % heartSymbols.length];
            heart.style.color = colors[i % colors.length];

            const startX = Math.random() * 92 + 4;
            const startY = Math.random() * 75 + 15;

            const driftX = ((Math.random() - 0.5) * 320).toFixed(0) + 'px';
            const driftY = ((Math.random() - 0.65) * 340).toFixed(0) + 'px';
            const targetScale = (Math.random() * 0.9 + 1.15).toFixed(2);
            const rot = ((Math.random() - 0.5) * 55).toFixed(0) + 'deg';

            const baseSize = Math.floor(Math.random() * 72 + 64);
            const duration = (Math.random() * 0.7 + 1.25).toFixed(2) + 's';

            heart.style.left = startX + 'vw';
            heart.style.top = startY + 'vh';
            heart.style.fontSize = baseSize + 'px';
            heart.style.setProperty('--drift-x', driftX);
            heart.style.setProperty('--drift-y', driftY);
            heart.style.setProperty('--target-scale', targetScale);
            heart.style.setProperty('--rot', rot);
            heart.style.animationDuration = duration;

            container.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 2400);
        }, i * 28);
    }
}

// 2a. Efek Hujan Love Jatuh ke Bawah di Background Web (Setelah Amplop Dibuka)
function startBackgroundHeartRain(count = 22) {
    const container = document.getElementById('bgRainHearts');
    if (!container) return;
    container.innerHTML = '';

    const symbols = ['❤', '♥'];

    for (let i = 0; i < count; i++) {
        const drop = document.createElement('span');
        drop.className = 'rain-heart';
        drop.textContent = symbols[i % symbols.length];

        const leftPos = (Math.random() * 98).toFixed(2) + 'vw';
        const fontSize = Math.floor(Math.random() * 14 + 14) + 'px';
        const duration = (Math.random() * 6 + 7).toFixed(2) + 's';
        const delay = (Math.random() * 4).toFixed(2) + 's';
        const swayX = ((Math.random() - 0.5) * 70).toFixed(0) + 'px';
        const startRot = ((Math.random() - 0.5) * 28).toFixed(0) + 'deg';
        const endRot = ((Math.random() - 0.5) * 36).toFixed(0) + 'deg';
        const maxOpacity = (Math.random() * 0.16 + 0.16).toFixed(2);

        drop.style.left = leftPos;
        drop.style.fontSize = fontSize;
        drop.style.animationDuration = duration;
        drop.style.animationDelay = delay;
        drop.style.setProperty('--sway-x', swayX);
        drop.style.setProperty('--start-rot', startRot);
        drop.style.setProperty('--end-rot', endRot);
        drop.style.setProperty('--max-opacity', maxOpacity);

        container.appendChild(drop);
    }
}

// 2b. Efek Bintang Berkilau Kedip-Kedip di Background Web (Setelah Amplop Dibuka)
function startBackgroundTwinkleStars(count = 28) {
    const container = document.getElementById('bgTwinkleStars');
    if (!container) return;
    container.innerHTML = '';

    const starSymbols = ['✦', '✧', '✦'];

    for (let i = 0; i < count; i++) {
        const star = document.createElement('span');
        star.className = 'twinkle-star';
        star.textContent = starSymbols[i % starSymbols.length];

        const leftPos = (Math.random() * 96 + 1).toFixed(2) + 'vw';
        const topPos = (Math.random() * 94 + 2).toFixed(2) + 'vh';
        const fontSize = Math.floor(Math.random() * 12 + 10) + 'px';
        const duration = (Math.random() * 2.2 + 1.8).toFixed(2) + 's';
        const delay = (-Math.random() * 4).toFixed(2) + 's';
        const maxOpacity = (Math.random() * 0.4 + 0.48).toFixed(2);

        star.style.left = leftPos;
        star.style.top = topPos;
        star.style.fontSize = fontSize;
        star.style.setProperty('--twinkle-dur', duration);
        star.style.setProperty('--twinkle-delay', delay);
        star.style.setProperty('--max-star-opacity', maxOpacity);

        container.appendChild(star);
    }
}

// 3. Fungsi Kue & Efek Bekas Api Saat Lilin Diklik
function buildCakeBaseDots() {
    const baseDots = document.getElementById('cakeBaseDots');
    if (!baseDots) return;
    baseDots.innerHTML = '';
    for (let i = 0; i < 11; i++) {
        const dot = document.createElement('span');
        dot.className = 'cake-dot';
        baseDots.appendChild(dot);
    }
}

function initCandleBurnEffects() {
    const wraps = document.querySelectorAll('.flame-wrap');
    wraps.forEach((wrap) => {
        if (!wrap.querySelector('.wick-char')) {
            const wick = document.createElement('div');
            wick.className = 'wick-char';
            wrap.appendChild(wick);
        }
        if (!wrap.querySelector('.ember-glow')) {
            const ember = document.createElement('div');
            ember.className = 'ember-glow';
            wrap.appendChild(ember);
        }
    });
}

buildCakeBaseDots();
initCandleBurnEffects();

function toggleCandle(candleEl) {
    candleEl.classList.toggle('blown');

    const ember = candleEl.querySelector('.ember-glow');
    const smoke = candleEl.querySelector('.smoke');
    if (ember) {
        ember.style.animation = 'none';
        void ember.offsetWidth;
        ember.style.animation = '';
    }
    if (smoke) {
        smoke.style.animation = 'none';
        void smoke.offsetWidth;
        smoke.style.animation = '';
    }

    const allCandles = document.querySelectorAll('.candle-unit');
    const blownCount = document.querySelectorAll('.candle-unit.blown').length;
    const instruction = document.getElementById('cakeInstruction');

    if (blownCount === allCandles.length) {
        instruction.textContent = "yey! make a wish";
    } else if (blownCount > 0) {
        instruction.textContent = "klik lilin nya (" + (allCandles.length - blownCount) + " lilin menyala)";
    } else {
        instruction.textContent = "klik lilin nya";
    }
}

// 4. Fungsi Putar Lagu Setelah Amplop Dibuka
const music = document.getElementById('bgMusic');

function playMusicAfterEnvelope() {
    if (!music) return;
    music.play().then(() => {
        isPlaying = true;
    }).catch(() => {
        // Jika browser memblokir autoplay, lagu tetap aman tanpa error mengganggu
        isPlaying = false;
    });
}

// 5. Botol Shake Keluar Notes (Judul di Tengah, Isi di Bawahnya)
const bottleNotes = [
    {
        title: "note 1",
        body: "selamat sayang semoga di 21 tahun ini banyak hal baik yang datang ke kamu"
    },
    {
        title: "note 2",
        body: "makasih karena kamu selalu jadi pendengar dan rumah paling nyaman buat nyeritain banyak hal"
    },
    {
        title: "note 3",
        body: "aku harap kamu selalu bahagia , kalau blom, semoga aku bisa jadi salah satu alasan kamu tersenyum"
    },
    {
        title: "note 4",
        body: "i love u, always"
    },
    {
        title: "note 5",
        body: "semoga perjalanan cerita kita masih panjang ya bub, karena masih banyak tempat-tempat indah yang harus kita datengin"
    },
    {
        title: "note 6",
        body: "semoga hari ini, besok, dan seterusnya kita bisa sama sama trus"
    }
];

let lastNoteIndex = -1;

function shakeBottle() {
    const bottle = document.getElementById('wishBottle');
    const noteCard = document.getElementById('poppedNoteCard');
    const noteTitle = document.getElementById('poppedNoteTitle');
    const noteText = document.getElementById('poppedNoteText');
    if (!bottle || !noteCard || !noteTitle || !noteText) return;

    bottle.classList.remove('shaking');
    void bottle.offsetWidth;
    bottle.classList.add('shaking');

    let nextIndex = Math.floor(Math.random() * bottleNotes.length);
    if (bottleNotes.length > 1 && nextIndex === lastNoteIndex) {
        nextIndex = (nextIndex + 1) % bottleNotes.length;
    }
    lastNoteIndex = nextIndex;

    setTimeout(() => {
        noteTitle.textContent = bottleNotes[nextIndex].title;
        noteText.textContent = bottleNotes[nextIndex].body;
        noteCard.style.display = 'block';
        noteCard.classList.remove('note-pop');
        void noteCard.offsetWidth;
        noteCard.classList.add('note-pop');
    }, 260);
}

// 6. Animasi Muncul Halus Saat Halaman Di-scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 90) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
revealOnScroll();