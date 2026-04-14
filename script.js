// ===== REAL TERMINAL TYPING EFFECT =====
const typingLines = document.querySelectorAll('.typing-effect');

typingLines.forEach((line, index) => {
    const text = line.textContent;
    line.textContent = '';

    setTimeout(() => {
        let i = 0;
        const type = () => {
            if (i < text.length) {
                line.textContent += text.charAt(i);
                i++;
                setTimeout(type, 25);
            }
        };
        type();
    }, index * 500);
});

// ===== FINAL BOSS LOADER =====
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const fill = document.querySelector(".loader-bar-fill");
    const sound = document.getElementById("bootSound");

    // OPTIONAL SOUND
    if (sound) {
        sound.volume = 0.4;
        sound.play().catch(() => {});
    }

    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 15;

        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);

            setTimeout(() => {
                loader.classList.add("loader-exit");

                setTimeout(() => {
                    loader.remove();
                }, 800);

            }, 600);
        }

        fill.style.width = progress + "%";
    }, 200);
});

// ENTER KEY TO START
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && loadingDone) {
        finishLoading();
    }
});


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});


// ===== THREE.JS BACKGROUND =====
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 50;

const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 200;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.2,
    color: 0x00ffff,
    transparent: true,
    opacity: 0.4
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.0007;
    renderer.render(scene, camera);
}
animate();


// ===== MATRIX EFFECT (SOFT) =====
const matrixCanvas = document.getElementById('matrix');
const ctx = matrixCanvas.getContext('2d');

matrixCanvas.width = window.innerWidth;
matrixCanvas.height = window.innerHeight;

const chars = '01';
const fontSize = 14;
const columns = matrixCanvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 8, 22, 0.15)';
    ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

    ctx.fillStyle = 'rgba(0, 255, 255, 0.15)';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 70);


// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .tech-category, .about-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(60px)';
    el.style.transition = 'all 0.8s ease';
    observer.observe(el);
});
// ===== 3D HERO MOUSE TILT =====
const hero = document.querySelector('.hero-container');

document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 25;
    const y = (window.innerHeight / 2 - e.clientY) / 25;

    hero.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});


// ===== PARALLAX DEPTH =====
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

    document.querySelectorAll('.profile-ring').forEach((el, i) => {
        el.style.transform = `translate(${moveX * (i+1)}px, ${moveY * (i+1)}px)`;
    });

    document.querySelectorAll('.tech-orb').forEach((el, i) => {
        el.style.transform = `translate(${moveX * (i+2)}px, ${moveY * (i+2)}px)`;
    });
});


// ===== MAGNETIC BUTTON EFFECT =====
document.querySelectorAll('.btn-neon, .btn-outline').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0,0)';
    });
});


// ===== PROJECT CARD HOVER GLOW =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(circle at ${x}px ${y}px,
            rgba(0,255,255,0.15),
            rgba(10,20,40,0.9) 40%)
        `;
    });

    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(10,20,40,0.8)';
    });
});


// ===== FLOATING ANIMATION =====
document.querySelectorAll('.tech-orb').forEach((orb, i) => {
    orb.style.animation = `float 4s ease-in-out infinite`;
});
window.addEventListener('load', () => {
    const sound = document.getElementById('bootSound');
    sound.volume = 0.3;
    sound.play().catch(() => {});
});