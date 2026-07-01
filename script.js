// ===== MOBILE HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('.nav-links a, .footer-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu
                navLinks.classList.remove('active');
            }
        }
    });
});

// ===== TYPING EFFECT FOR HERO TITLE =====
const heroTitle = document.querySelector('.hero-title');
const originalText = heroTitle.innerHTML;
const spanContent = document.querySelector('.hero-title span').textContent;

// We'll keep the span as is and just animate the text before it
const textBeforeSpan = originalText.split('<span>')[0];
const spanText = spanContent;

let index = 0;
let isTyping = true;

function typeEffect() {
    const currentText = textBeforeSpan + '<span>' + spanText.slice(0, index) + '</span>';
    heroTitle.innerHTML = currentText;
    
    if (index < spanText.length) {
        index++;
        setTimeout(typeEffect, 150);
    } else {
        // Reset after a pause
        setTimeout(() => {
            index = 0;
            typeEffect();
        }, 3000);
    }
}

// Start typing effect after page load
window.addEventListener('load', () => {
    setTimeout(typeEffect, 500);
});

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all feature cards and about content
document.querySelectorAll('.feature-card, .about-content, .contact-form, .contact-info').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 0.8s ease';
    observer.observe(el);
});

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
});

// ===== FORM SUBMISSION (Demo) =====
document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('🚀 Thank you for your message! Our team will get back to you soon.');
    this.reset();
});

// ===== CONSOLE EASTER EGG =====
console.log('🤖 Welcome to Cyborg!');
console.log('⚡ The future is here.');
console.log('🔗 Connect with us: contact@cyborg.tech');