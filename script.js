document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth outline follow
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    // Hover effects for links and buttons
    const interactables = document.querySelectorAll('a, button, .stat-card, .skill-category, .timeline-content');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '70px';
            cursorOutline.style.height = '70px';
            cursorOutline.style.backgroundColor = 'rgba(255, 153, 0, 0.1)';
            cursorDot.style.backgroundColor = 'var(--color-akatsuki-red)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorDot.style.backgroundColor = 'var(--color-orange)';
        });
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 10%';
            navbar.style.background = 'rgba(10, 10, 11, 0.95)';
        } else {
            navbar.style.padding = '1.5rem 10%';
            navbar.style.background = 'rgba(10, 10, 11, 0.8)';
        }
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Apply reveal to sections and cards
    const revealElements = document.querySelectorAll('.section-header, .about-grid, .skill-category, .timeline-item, .contact-card');

    // Add initial class for JS reveal
    revealElements.forEach(el => {
        el.classList.add('reveal-on-scroll');
        revealObserver.observe(el);
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Scroll Indicator Behavior
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '1';
            }
        });
    }
    // Smoke Poof Effect on Button Click
    const summonBtn = document.querySelector('.btn.secondary');
    if (summonBtn) {
        summonBtn.addEventListener('click', (e) => {
            e.preventDefault();
            createPoof(e.clientX, e.clientY);
            setTimeout(() => {
                window.location.href = summonBtn.getAttribute('href');
            }, 500);
        });
    }

    function createPoof(x, y) {
        const poof = document.createElement('div');
        poof.className = 'poof';
        poof.style.left = `${x}px`;
        poof.style.top = `${y}px`;
        document.body.appendChild(poof);

        // Remove after animation
        setTimeout(() => poof.remove(), 600);
    }
});

// CSS Injection for Reveal and Poof Classes
const style = document.createElement('style');
style.textContent = `
    .reveal-on-scroll {
        opacity: 0;
        transform: translateY(40px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .reveal-on-scroll.active {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item.reveal-on-scroll {
        transform: translateX(-40px);
    }
    
    .timeline-item:nth-child(even).reveal-on-scroll {
        transform: translateX(40px);
    }
    
    .timeline-item.reveal-on-scroll.active {
        transform: translateX(0);
    }

    .poof {
        position: fixed;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, #fff 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: poof-anim 0.6s ease-out forwards;
        z-index: 10000;
        pointer-events: none;
        box-shadow: 0 0 50px #fff;
    }

    @keyframes poof-anim {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0.8; }
        50% { transform: translate(-50%, -50%) scale(2); opacity: 0.5; }
        100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
    }
`;
document.head.appendChild(style);
