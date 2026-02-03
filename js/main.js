// ===== KUIMBA SHIRI - LUXURY INTERACTIONS =====

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initFloatingCTA();
    initSoundscape();
    initCounters();
    initSmoothScroll();
    initMobileNav();
    initParallax();
    initFormValidation();
});

// ----- Header Scroll Effect -----
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ----- Floating CTA -----
function initFloatingCTA() {
    const cta = document.getElementById('floatingCta');
    const hero = document.getElementById('hero');

    if (!cta || !hero) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cta.classList.remove('visible');
            } else {
                cta.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });

    observer.observe(hero);
}

// ----- Soundscape Toggle -----
function initSoundscape() {
    const toggle = document.getElementById('soundscapeToggle');
    if (!toggle) return;

    let isPlaying = false;
    let audio = null;

    toggle.addEventListener('click', () => {
        if (!audio) {
            // Create audio element (would need actual bird sound file)
            audio = new Audio();
            audio.loop = true;
            audio.volume = 0.3;
        }

        if (isPlaying) {
            audio.pause();
            toggle.classList.remove('active');
        } else {
            // In production, add actual audio source
            toggle.classList.add('active');
        }

        isPlaying = !isPlaying;
    });
}

// ----- Animated Counters -----
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                el.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        };

        update();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ----- Smooth Scroll -----
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile nav if open
                const navMenu = document.getElementById('navMenu');
                if (navMenu) navMenu.classList.remove('active');
            }
        });
    });
}

// ----- Mobile Navigation -----
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    const body = document.body;

    if (!toggle || !menu) return;

    // Create overlay backdrop
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        z-index: 150;
    `;
    document.body.appendChild(overlay);

    const openMenu = () => {
        menu.classList.add('active');
        toggle.classList.add('active');
        overlay.style.opacity = '1';
        overlay.style.visibility = 'visible';
        body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
        if (menu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close on overlay click
    overlay.addEventListener('click', closeMenu);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close menu when clicking nav links
    menu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// ----- Parallax Effects -----
function initParallax() {
    const heroImg = document.querySelector('.hero__background');
    if (!heroImg) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImg.style.transform = `translateY(${rate}px)`;
    });
}

// ----- Form Validation -----
function initFormValidation() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple validation
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#c9a962';
            } else {
                input.style.borderColor = '';
            }
        });

        if (isValid) {
            // Show success message
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Inquiry Sent!';
            btn.style.background = '#5a7a6c';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                form.reset();
            }, 3000);
        }
    });
}

// ----- Reveal Animations on Scroll -----
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.experience-card, .feature, .badge').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Add class for revealed elements
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `.revealed { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
});
