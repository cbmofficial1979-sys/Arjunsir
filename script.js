document.addEventListener('DOMContentLoaded', () => {

    /* --- AUDIO CONTROL & ENTRANCE --- */
    const bgMusic = document.getElementById('bg-music');
    const overlay = document.getElementById('entrance-overlay');
    const entranceBtn = document.querySelector('.entrance-btn');

    // Entrance Click
    if (entranceBtn) {
        entranceBtn.addEventListener('click', () => {
            overlay.classList.add('hidden');
            // Try to play music silently
            if (bgMusic) {
                bgMusic.play().catch(() => {
                    // Silently handle if autoplay blocked
                });
            }
        });
    }

    /* --- ENHANCED SCROLL REVEAL (PARALLAX FEEL) --- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stagger children elements if any
                const children = entry.target.querySelectorAll('.stagger-item');
                children.forEach((child, index) => {
                    setTimeout(() => child.classList.add('visible'), index * 100);
                });
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    /* --- PREMIUM 3D CARD TILT EFFECT --- */
    const cards = document.querySelectorAll('.couple-card, .event-card, .mantra-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation based on cursor position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg rotation
            const rotateY = ((x - centerX) / centerX) * 5;

            // Apply 3D transform with lighting gradient
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

            // Dynamic lighting effect
            /* Assumes card has overflow:hidden or a specific overlay div for sheen */
        });

        card.addEventListener('mouseleave', () => {
            // Reset to flat state gracefully
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });

    /* --- GYROSCOPE PARALLAX (MOBILE) --- */
    if (window.DeviceOrientationEvent && 'ontouchstart' in window) {
        window.addEventListener('deviceorientation', (e) => {
            const tiltX = (e.beta || 0) / 5; // Forward/Back
            const tiltY = (e.gamma || 0) / 5; // Left/Right

            // Apply subtle parallax to floating elements
            const floatingIcons = document.querySelectorAll('.main-ganesh, .hero-om');
            floatingIcons.forEach(icon => {
                icon.style.transform = `translate(${tiltY}px, ${tiltX}px)`;
            });
        });
    }

});
