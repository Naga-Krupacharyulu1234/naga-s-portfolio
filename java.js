// Scroll animation
window.addEventListener('scroll', () => {
    document.querySelectorAll('.animate-text, .animate-card').forEach(el => {
        let rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});
