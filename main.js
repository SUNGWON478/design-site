document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
});

/**
 * Navigation Overlay Toggle
 */
function initNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const body = document.body;
    const navLinks = document.querySelectorAll('.nav-links a');

    menuToggle.addEventListener('click', () => {
        const isOpen = body.classList.contains('nav-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    function openMenu() {
        body.classList.add('nav-open');
        menuToggle.querySelector('.menu-label').textContent = 'CLOSE';
    }

    function closeMenu() {
        body.classList.remove('nav-open');
        menuToggle.querySelector('.menu-label').textContent = 'MENU';
    }
}

/**
 * Scroll Reveal Effects
 */
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Targets for reveal
    const revealTargets = document.querySelectorAll('section, .grid-item, .event-item');
    revealTargets.forEach(target => {
        target.classList.add('reveal'); // Initial state
        observer.observe(target);
    });
}

// Add reveal styles dynamically if not in CSS
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .reveal.is-visible {
        opacity: 1;
        transform: translateY(0);
    }
    #hero.reveal {
        transform: none;
    }
`;
document.head.appendChild(style);
