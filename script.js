// Intersection Observer for Scroll Animations
const observeElements = (selector, activeClass = 'active') => {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(activeClass);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
};

document.addEventListener('DOMContentLoaded', () => {
    // Reveal Hero elements on load
    setTimeout(() => {
        observeElements('.slide-up');
    }, 100);

    // Reveal elements on scroll
    observeElements('.reveal');
    observeElements('.reveal-left');
    observeElements('.reveal-right');

    // Navbar transparency logic
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-black/80', 'py-2');
            nav.classList.remove('bg-black/50', 'py-4');
        } else {
            nav.classList.add('bg-black/50', 'py-4');
            nav.classList.remove('bg-black/80', 'py-2');
        }
    });

    // Parallax effect for hero image
    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        const offset = window.scrollY;
        heroImg.style.transform = `scale(1.1) translateY(${offset * 0.15}px)`;
    });
});
