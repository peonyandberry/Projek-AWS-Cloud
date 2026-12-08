/* ===== Mobile Navigation Toggle ===== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Close mobile menu when a link is clicked or Escape is pressed
navMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
    }
});

/* ===== Active Section Highlighting ===== */
const navLinks = document.querySelectorAll('#navMenu a[href^="#"]');
const sectionIds = [...navLinks].map(a => a.getAttribute('href'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sectionIds.forEach(id => {
    const el = document.querySelector(id);
    if (el) observer.observe(el);
});

/* ===== Back to Top ===== */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.skip-link')?.focus();
});

/* ===== Contact Form (mailto) =====
   Frontend-only site: this opens the visitor's email app with a
   pre-filled draft. Replace TO_ADDRESS with a real email to activate,
   or wire up a backend (Formspree / AWS Lambda + API Gateway) later. */
const TO_ADDRESS = "ilhamhaizi16@gmail.com";

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const statusMsg = document.getElementById('statusMsg');
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    if (TO_ADDRESS === "TBD") {
        statusMsg.textContent = "Email address not configured yet — please reach out via GitHub or LinkedIn.";
        statusMsg.style.color = "#ff9900";
        return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${TO_ADDRESS}?subject=${subject}&body=${body}`;

    statusMsg.textContent = "Opening your email app with a pre-filled message...";
    statusMsg.style.color = "#4ade80";
    this.reset();
});
