/* ==========================================================================
   DISHA KANOJIYA - PORTFOLIO INTERACTIVE SCRIPT (FIXED)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio script running safely.');

    // ===== 1. PREVENT CANVASES & OVERLAYS FROM BLOCKING CLICKS =====
    const bgCanvas = document.getElementById('bg-canvas');
    const matrixCanvas = document.getElementById('matrix');

    if (bgCanvas) bgCanvas.style.pointerEvents = 'none';
    if (matrixCanvas) matrixCanvas.style.pointerEvents = 'none';

    // ===== 2. MOBILE NAVIGATION =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    const closeMenu = () => {
        if (navLinks) navLinks.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    };

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeMenu());
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) closeMenu();
        });
    }

    // ===== 3. REAL TERMINAL TYPING EFFECT =====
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

    // ===== 4. FINAL BOSS LOADER =====
    const bootLoader = document.getElementById("loader");
    const loaderFill = document.querySelector(".loader-bar-fill");
    const bootSound = document.getElementById("bootSound");

    if (bootSound) {
        bootSound.volume = 0.4;
        bootSound.play().catch(() => {});
    }

    if (bootLoader) {
        let progress = 0;
        const finishLoader = () => {
            if (loaderFill) loaderFill.style.width = "100%";
            bootLoader.classList.add("loader-exit");
            bootLoader.style.pointerEvents = 'none';
            setTimeout(() => {
                if (bootLoader.parentNode) {
                    bootLoader.parentNode.removeChild(bootLoader);
                }
            }, 800);
        };

        if (loaderFill) {
            const interval = setInterval(() => {
                progress = Math.min(progress + Math.random() * 18, 100);
                loaderFill.style.width = progress + "%";

                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(finishLoader, 300);
                }
            }, 120);

            setTimeout(() => {
                clearInterval(interval);
                finishLoader();
            }, 1800);
        } else {
            setTimeout(finishLoader, 800);
        }
    }

    // ===== 5. FIX: VIEW PROJECTS BUTTON & ANCHOR SMOOTH SCROLL =====
    const handleSmoothScroll = (targetId) => {
        if (!targetId || targetId === '#' || targetId.length <= 1) return;
        try {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.replaceState(null, '', targetId);
            }
        } catch (err) {
            console.warn('Invalid selector for scroll:', targetId, err);
        }
    };

    // Attach click event specifically for View Projects buttons
    const projectsButtons = document.querySelectorAll('a[href="#projects"], .btn-outline[href="#projects"], #btn-view-projects');
    projectsButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            handleSmoothScroll('#projects');
        });
    });

    // Attach click event for all anchor links starting with #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href !== '#' && href.length > 1) {
                e.preventDefault();
                handleSmoothScroll(href);
            }
        });
    });

    // ===== 6. FIX: DOWNLOAD RESUME BUTTON =====
    const resumeButtons = document.querySelectorAll('#download-resume, a[href*="resume"], a[download]');
    resumeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log('Download Resume triggered');
            const href = btn.getAttribute('href') || './assets/resume.pdf';
            const fileName = btn.getAttribute('download') || 'Disha_Kanojiya_Resume.pdf';

            // Create temporary link element to ensure cross-browser download trigger
            try {
                const tempLink = document.createElement('a');
                tempLink.href = href;
                tempLink.setAttribute('download', fileName);
                tempLink.target = '_blank';
                document.body.appendChild(tempLink);
                tempLink.click();
                document.body.removeChild(tempLink);
            } catch (err) {
                console.error('Download click error:', err);
            }
        });
    });

    // ===== 7. THREE.JS BACKGROUND =====
    if (bgCanvas && typeof THREE !== 'undefined') {
        try {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true });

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

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        } catch (e) {
            console.warn('Three.js initialization skipped:', e.message);
        }
    }

    // ===== 8. MATRIX EFFECT =====
    if (matrixCanvas && matrixCanvas.getContext) {
        try {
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

            window.addEventListener('resize', () => {
                matrixCanvas.width = window.innerWidth;
                matrixCanvas.height = window.innerHeight;
            });
        } catch (e) {
            console.warn('Matrix effect skipped:', e.message);
        }
    }

    // ===== 9. SCROLL REVEAL =====
    if ('IntersectionObserver' in window) {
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
    }

    // ===== 10. PARALLAX DEPTH =====
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

        document.querySelectorAll('.profile-ring').forEach((el, i) => {
            el.style.transform = `translate(${moveX * (i + 1)}px, ${moveY * (i + 1)}px)`;
        });

        document.querySelectorAll('.tech-orb').forEach((el, i) => {
            el.style.transform = `translate(${moveX * (i + 2)}px, ${moveY * (i + 2)}px)`;
        });
    });

    // ===== 11. PROJECT CARD HOVER GLOW =====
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
});
