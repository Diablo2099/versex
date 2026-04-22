const bgMusic = document.getElementById('bg-music');
const clickSound = document.getElementById('click-sound');
const cardSound = document.getElementById('card-sound'); // Новый звук

bgMusic.volume = 0.6;
clickSound.volume = 0.5;
cardSound.volume = 0.7;

document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});

document.getElementById('play-btn').addEventListener('click', () => {
    bgMusic.play();
    switchScreen('start-screen', 'intro-screen', playIntro);
});

document.querySelectorAll('.next-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const currentScreen = e.target.closest('.screen').id;
        const targetScreen = e.target.getAttribute('data-target');

        // Если идем на экран с карточками
        if (targetScreen === 'cards-screen') {
            switchScreen(currentScreen, targetScreen, startCardsSequence);
        } else if (targetScreen === 'outro-screen') {
            switchScreen(currentScreen, targetScreen, playOutro);
        } else {
            prepareContent(targetScreen);
            switchScreen(currentScreen, targetScreen, () => animateContent(targetScreen));
        }
    });
});

function switchScreen(fromId, toId, callback = null) {
    const fromScreen = document.getElementById(fromId);
    const toScreen = document.getElementById(toId);

    gsap.to(fromScreen, {
        opacity: 0,
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
            fromScreen.classList.remove('active');
            toScreen.classList.add('active');

            gsap.to(toScreen, {
                opacity: 1,
                duration: 1.5,
                ease: "power2.inOut",
                onComplete: () => {
                    if (callback) callback();
                }
            });
        }
    });
}

function playIntro() {
    const tl = gsap.timeline();

    tl.to("#intro-text-1", { opacity: 1, filter: "blur(0px)", duration: 2.5, ease: "power2.out" })
        .to("#intro-text-1", { scale: 1.05, duration: 3, ease: "none" }, "-=2.5")
        .to("#intro-text-1", { opacity: 0, filter: "blur(10px)", duration: 2 })

        .to("#intro-text-2", { opacity: 1, filter: "blur(0px)", duration: 2, ease: "power2.out" })
        .to("#intro-text-2", { scale: 1.05, duration: 2.5, ease: "none" }, "-=2")
        .to("#intro-text-2", { opacity: 0, filter: "blur(10px)", duration: 1.5 })

        .to("#intro-text-3", { opacity: 1, filter: "blur(0px)", duration: 2.5, ease: "power2.out" })
        .to("#intro-text-3", { scale: 1.05, duration: 3, ease: "none" }, "-=2.5")
        .to("#intro-text-3", { opacity: 0, filter: "blur(10px)", duration: 2 })

        .call(() => {
            prepareContent('prologue-screen');
            switchScreen('intro-screen', 'prologue-screen', () => animateContent('prologue-screen'));
        });
}

function prepareContent(screenId) {
    const screen = document.getElementById(screenId);
    const box = screen.querySelector('.content-box');
    const elements = screen.querySelectorAll('.section-title, .sensual-text, .aesthetic-btn');

    if (box) gsap.set(box, { opacity: 0, scale: 0.95 });
    if (elements.length > 0) gsap.set(elements, { y: 30, opacity: 0, filter: "blur(10px)" });
}

function animateContent(screenId) {
    const screen = document.getElementById(screenId);
    const box = screen.querySelector('.content-box');
    const title = screen.querySelector('.section-title');
    const text = screen.querySelector('.sensual-text');
    const btn = screen.querySelector('.aesthetic-btn');

    const tl = gsap.timeline();

    if (box) tl.to(box, { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" });

    tl.to(title, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, "-=0.5")
        .to(text, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, "-=0.8")
        .to(btn, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, "-=0.8");
}

// ==========================================
// ЛОГИКА 3D КАРТОЧЕК (Новое)
// ==========================================

// Тексты для карточек (учитываем диплом, ожидание и нарастающее желание)
const cardTexts = [
    "Я знаю, как сильно ты сейчас устаешь. <br>Диплом, суета, бесконечные дни... <br>Но представь на секунду, <span class='card-highlight'>что будет потом.</span>",
    "Два месяца. Кажется, что это целая вечность. <br>Но это лишь время, за которое наше желание <span class='card-highlight'>достигнет абсолютного предела.</span>",
    "Я часто закрываю глаза и представляю нашу первую встречу. <br>Тот самый момент, когда исчезнет расстояние, и я смогу <span class='card-highlight'>подойти к тебе вплотную.</span>",
    "Провести рукой по твоей шее... <br>Почувствовать, как сбивается твое дыхание. <br>Увидеть в твоих глазах <span class='card-highlight'>то же безумие, что сжигает меня.</span>",
    "Между нами сейчас расстояние, но я уже чувствую тепло твоей кожи. <br>И я знаю, что <span class='card-highlight'>ты тоже это чувствуешь.</span>",
    "Каждое твое фото, каждый взгляд — это искра. <br>Я собираю их все, чтобы при встрече <span class='card-highlight'>разжечь настоящий пожар.</span>",
    "Просто помни: пока ты справляешься со всем этим миром... <br>Есть тот, кто ждет момента, чтобы <span class='card-highlight'>забрать тебя в наш.</span>"
];

function startCardsSequence() {
    const container = document.getElementById('cards-container');
    container.innerHTML = ''; // Очищаем контейнер

    // Генерируем HTML карточек
    cardTexts.forEach((text, index) => {
        const card = document.createElement('div');
        card.className = 'sensual-card';
        card.id = `card-${index}`;
        card.innerHTML = `<p class="card-text">${text}</p>`;
        container.appendChild(card);
    });

    const tl = gsap.timeline();

    // Анимируем каждую карточку по очереди
    cardTexts.forEach((_, index) => {
        const card = `#card-${index}`;

        // 1. Воспроизводим звук перед появлением карточки
        tl.call(() => {
            cardSound.currentTime = 0;
            cardSound.play();
        });

        // 2. Карточка выплывает из 3D пространства (эффект "всплытия" перед глазами)
        tl.to(card, {
            opacity: 1,
            rotateX: 0,
            translateZ: 0,
            translateY: 0,
            duration: 2.5,
            ease: "power3.out"
        });

        // 3. Карточка висит 10 секунд и МЕДЛЕННО увеличивается (чтобы не казалась зависшей картинкой)
        tl.to(card, {
            scale: 1.08,
            duration: 10,
            ease: "none"
        });

        // 4. Карточка растворяется и улетает во тьму
        tl.to(card, {
            opacity: 0,
            filter: "blur(20px)",
            scale: 1.15,
            duration: 2.5,
            ease: "power2.in"
        });
    });

    // 5. Когда все карточки закончились — переходим к Аутро
    tl.call(() => {
        switchScreen('cards-screen', 'outro-screen', playOutro);
    });
}

function playOutro() {
    const tl = gsap.timeline();
    gsap.to(bgMusic, { volume: 0, duration: 6, ease: "power2.inOut" });

    tl.to("#outro-text", { opacity: 1, filter: "blur(0px)", scale: 1, duration: 4, ease: "power2.out" })
        .to("#outro-text", { scale: 1.1, duration: 5, ease: "none" }, "-=4")
        .to("#outro-text", { opacity: 0, filter: "blur(20px)", duration: 4, delay: 1 });
}

// ==========================================
// АНИМАЦИЯ ФОНА (Медленно летящие искры)
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedY = Math.random() * -0.5 - 0.1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;

        const colors = ['rgba(255, 179, 198, ', 'rgba(200, 0, 50, ', 'rgba(100, 0, 20, '];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y < -10) {
            this.y = height + 10;
            this.x = Math.random() * width;
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color + '1)';
        ctx.fill();
    }
}

for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();