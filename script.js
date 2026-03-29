// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const nav = document.querySelector('nav');

// Handle Form Submission
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! I will get back to you soon.');
    contactForm.reset();
});

// Scroll Reveal Effect
function reveal() {
    const reveals = document.querySelectorAll("section");
    
    reveals.forEach(windowSection => {
        const windowHeight = window.innerHeight;
        const elementTop = windowSection.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            windowSection.classList.add("animate__animated", "animate__fadeInUp");
        }
    });
}

window.addEventListener("scroll", reveal);

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('shadow-xl', 'bg-slate-900/95');
    } else {
        nav.classList.remove('shadow-xl', 'bg-slate-900/80');
    }
});

// Initial trigger for sections already in view
reveal();