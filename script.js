const SECRET_PIN = "1234";
const TARGET_DATE = new Date("February 16, 2026 00:00:00").getTime();

// 1. PIN Logic (Support Auto-Jump Mobile)
const inputs = document.querySelectorAll('.pin-field');
inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        if (e.target.value.length >= 1 && index < inputs.length - 1) inputs[index + 1].focus();
    });
    input.addEventListener('keydown', (e) => {
        if (e.key === "Backspace" && e.target.value === "" && index > 0) inputs[index - 1].focus();
    });
});

function checkPin() {
    let code = "";
    inputs.forEach(i => code += i.value);
    if (code === SECRET_PIN) {
        const pinScreen = document.getElementById('pin-screen');
        pinScreen.style.opacity = "0";
        setTimeout(() => {
            pinScreen.style.display = 'none';
            const main = document.getElementById('main-content');
            main.style.display = 'flex';
            setTimeout(() => { main.style.opacity = '1'; }, 100);
            startTyping("Halo bulan, makasih sih ya udah nemenin aku, udah marahin aku, udah selalu sabar aku. makasih bulan");
            startCounter();
            initParticles();
        }, 500);
    } else {
        alert("Kode salah! Coba lagi ya.");
        inputs.forEach(i => i.value = "");
        inputs[0].focus();
    }
}

// 2. Theme Toggle
function toggleTheme() {
    const body = document.body;
    const isNight = body.classList.contains('theme-night');
    body.className = isNight ? 'theme-sun' : 'theme-night';
    document.getElementById('theme-icon').className = isNight ? 'fas fa-sun' : 'fas fa-moon';
    document.getElementById('main-icon').className = isNight ? 'fas fa-sun' : 'fas fa-moon';
}

// 3. Carousel
function jumpSlide(idx) {
    const slide = document.getElementById('carousel');
    slide.style.transform = `translateX(${-idx * 160}px)`; // Sesuai lebar img di CSS
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

// 4. Time Counter
function startCounter() {
    setInterval(() => {
        const diff = new Date().getTime() - TARGET_DATE;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById("timer").innerText = `${d}d ${h}h ${m}m ${s}s`;
    }, 1000);
}

// 5. Typing
function startTyping(text) {
    let i = 0;
    const box = document.getElementById('typing-text');
    function type() {
        if (i < text.length) { box.innerHTML += text.charAt(i++); setTimeout(type, 50); }
    }
    type();
}

// 6. Responsive Particles
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for(let i=0; i<40; i++) {
        particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, s: Math.random()*2, v: Math.random()*0.5+0.2 });
    }
    animate();
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = document.body.classList.contains('theme-night') ? '#9d81ff' : '#ff9d00';
    particles.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI*2); ctx.fill();
        p.y -= p.v; if(p.y < 0) p.y = canvas.height;
    });
    requestAnimationFrame(animate);
}

// 7. Magic Surprise
function showSurprise() {
    const isNight = document.body.classList.contains('theme-night');
    for(let i=0; i<20; i++) {
        const p = document.createElement('div');
        p.innerHTML = isNight ? "✨" : "☀️";
        p.style.cssText = `position:fixed; left:${Math.random()*100}vw; bottom:-20px; font-size:20px; transition:2.5s; z-index:9999;`;
        document.body.appendChild(p);
        setTimeout(() => { p.style.transform = `translateY(-110vh) rotate(360deg)`; p.style.opacity = "0"; }, 50);
        setTimeout(() => p.remove(), 3000);
    }
}

// Adjust Canvas on Resize
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });