function toggleDrawer() {
    const drawer = document.getElementById('drawer');
    const overlay = document.getElementById('drawer-overlay');
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Close drawer when clicking overlay
document.addEventListener('click', (e) => {
    if (e.target.id === 'drawer-overlay') toggleDrawer();
});

document.addEventListener('DOMContentLoaded', () => {
    // Modal Logic
    const modal = document.getElementById("pdf-modal");
    const downloadBtns = document.querySelectorAll('a[href="#signup"]');
    const closeBtn = document.querySelector(".close-btn");
    const leadForm = document.getElementById("lead-form");

    if (modal) {
        // Open Modal
        downloadBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = "flex";
            });
        });

        // Close Modal
        closeBtn.addEventListener('click', () => {
            modal.style.display = "none";
        });

        // Close on Outside Click
        window.addEventListener('click', (e) => {
            if (e.target == modal) {
                modal.style.display = "none";
            }
        });

        // Form Submit (Fake)
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = leadForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = "Downloading... 🚀";
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = "Check your Email! ✅";
                setTimeout(() => {
                    modal.style.display = "none";
                    btn.innerText = originalText;
                    btn.disabled = false;
                    leadForm.reset();
                }, 2000);
            }, 1000);
        });
    }

    console.log("Exam Volt Module Loaded... ⚡");

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple Reveal Animation on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.trick-card, .challenge-card');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
    // Toggle Answer Logic
    const toggleBtns = document.querySelectorAll('.cta-button.small');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.challenge-card');
            if (card) {
                const antiGravityMethod = card.querySelector('.method.antigravity');
                if (antiGravityMethod) {
                    // Highlight Animation
                    antiGravityMethod.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    antiGravityMethod.style.transform = 'scale(1.02)';
                    antiGravityMethod.style.boxShadow = '0 0 20px rgba(0, 227, 150, 0.4)';

                    setTimeout(() => {
                        antiGravityMethod.style.transform = 'scale(1)';
                        antiGravityMethod.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
                    }, 500);
                }
            }
        });
    });
});
