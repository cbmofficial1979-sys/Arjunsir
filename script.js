document.addEventListener('DOMContentLoaded', () => {

    /* --- AUDIO CONTROL & ENTRANCE --- */
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    const overlay = document.getElementById('entrance-overlay');
    const errorMsg = document.getElementById('audio-error');
    let isPlaying = false;

    // Entrance Click
    document.querySelector('.entrance-btn').addEventListener('click', () => {
        overlay.classList.add('hidden');
        playMusic();
    });

    function playMusic() {
        // Try to play
        const playPromise = bgMusic.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Success
                isPlaying = true;
                musicBtn.classList.add('playing');
                musicBtn.innerHTML = '<span>⏸️</span>';
                errorMsg.style.display = 'none'; // Hide error if it was showing
            }).catch(error => {
                console.warn("Audio Play Error:", error);

                // Show helpful message
                if (error.name === "NotSupportedError" || error.message.includes("supported")) {
                    errorMsg.innerText = "⚠️ Using online music (local file not found)";
                    errorMsg.style.display = 'block';
                    errorMsg.style.background = 'rgba(255, 165, 0, 0.8)'; // Orange for info
                    // Hide after 3 seconds
                    setTimeout(() => errorMsg.style.display = 'none', 3000);
                } else if (error.name === "NotAllowedError") {
                    // Should not happen in click handler
                } else {
                    // File missing, using fallback
                    errorMsg.innerText = "🎵 Playing online music (add bibaha.mp3 for custom music)";
                    errorMsg.style.display = 'block';
                    errorMsg.style.background = 'rgba(0, 128, 0, 0.8)'; // Green for success
                    setTimeout(() => errorMsg.style.display = 'none', 4000);
                }
            });
        }
    }

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicBtn.innerHTML = '<span>🎵</span>';
        } else {
            playMusic();
        }
        isPlaying = !isPlaying;
    });

    /* --- SCROLL OBSERVER --- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    /* --- 3D CARD TILT --- */
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    /* --- CANVAS ANIMATION (GOLD DUST & PETALS) --- */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];

    // Resize Canvas
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Enhanced Particle Class
    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height - height;
            this.size = Math.random() * 12 + 6; // Larger: 6-18px
            this.speed = Math.random() * 1.5 + 0.8; // Slower, more graceful
            this.angle = Math.random() * 360;
            this.spin = Math.random() * 3 - 1.5;
            this.sway = Math.random() * 2;

            // More variety: Gold, Orange, Red
            const colorChoice = Math.random();
            if (colorChoice < 0.4) {
                // Gold particles
                this.color = `rgba(255, 215, 0, ${Math.random() * 0.6 + 0.3})`;
                this.isPetal = false;
            } else if (colorChoice < 0.7) {
                // Red petals
                this.color = `rgba(220, 20, 60, ${Math.random() * 0.5 + 0.4})`;
                this.isPetal = true;
            } else {
                // Orange petals
                this.color = `rgba(255, 107, 53, ${Math.random() * 0.5 + 0.3})`;
                this.isPetal = true;
            }
        }

        update() {
            this.y += this.speed;
            this.x += Math.sin(this.angle * Math.PI / 180) * this.sway;
            this.angle += this.spin;

            if (this.y > height + 50) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle * Math.PI / 180);

            // Add glow effect
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;

            ctx.fillStyle = this.color;
            ctx.beginPath();

            if (this.isPetal) {
                // Enhanced petal with more curves
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(this.size * 0.8, -this.size * 0.6, this.size, this.size * 0.4, 0, this.size * 1.8);
                ctx.bezierCurveTo(-this.size, this.size * 0.4, -this.size * 0.8, -this.size * 0.6, 0, 0);
            } else {
                // Sparkle (star shape for gold dust)
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 72 - 90) * Math.PI / 180;
                    const x = Math.cos(angle) * this.size / 2.5;
                    const y = Math.sin(angle) * this.size / 2.5;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
            }

            ctx.fill();
            ctx.restore();
        }
    }

    // Init Particles
    function initParticles() {
        particles = [];
        const particleCount = window.innerWidth < 768 ? 60 : 120; // More particles!
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
});
