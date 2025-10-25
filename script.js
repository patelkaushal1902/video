// Load Footer
document.addEventListener('DOMContentLoaded', () => {
    fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            document.querySelectorAll('#footer-placeholder').forEach(placeholder => {
                placeholder.innerHTML = data;
            });
            // Initialize form validation for footer contact form
            const footerForm = document.getElementById('footer-contact-form');
            if (footerForm) {
                footerForm.addEventListener('submit', handleFormSubmit);
            }
            // Initialize smooth scroll for contact links
            document.querySelectorAll('a[href="#contact"]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                });
            });
        });
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Contact Form Validation
function handleFormSubmit(e) {
    e.preventDefault();
    const firstName = e.target.querySelector('#footer-first-name').value;
    const lastName = e.target.querySelector('#footer-last-name').value;
    const email = e.target.querySelector('#footer-email').value;
    const phone = e.target.querySelector('#footer-phone').value;
    const message = e.target.querySelector('#footer-message').value;
    const projectType = e.target.querySelector('#footer-project-type').value;

    if (firstName && lastName && email && phone && message && projectType) {
        alert('Inquiry submitted successfully! We will get back to you soon.');
        e.target.reset();
    } else {
        alert('Please fill out all required fields.');
    }
}

// GSAP Animations
gsap.from('.hero-content', { opacity: 0, y: 50, duration: 1, delay: 0.5 });
gsap.from('.service-card', { opacity: 0, y: 50, duration: 1, stagger: 0.2, scrollTrigger: { trigger: '.service-grid' } });
gsap.from('.video-card', { opacity: 0, y: 50, duration: 1, stagger: 0.2, scrollTrigger: { trigger: '.video-grid' } });
gsap.from('.process-step', { opacity: 0, scale: 0.8, duration: 1, stagger: 0.2, scrollTrigger: { trigger: '.process-grid' } });
gsap.from('.testimonial-card', { opacity: 0, x: -50, duration: 1, stagger: 0.2, scrollTrigger: { trigger: '.testimonial-grid' } });
gsap.from('.about-content, .preview-img', { opacity: 0, y: 50, duration: 1, stagger: 0.3, scrollTrigger: { trigger: '.about-flex' } });
gsap.from('.footer-grid > *', { opacity: 0, y: 50, duration: 1, stagger: 0.2, scrollTrigger: { trigger: 'footer' } });

// Back to Top Button
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});