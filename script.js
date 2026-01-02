document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Animations (Intersection Observer) ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15, // Trigger when 15% of the item is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Form Handling ---
    const form = document.getElementById('bookingForm');
    const messageDiv = document.getElementById('formMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual page reload

        // Simulate sending data...
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';

        setTimeout(() => {
            // Success State
            form.reset();
            btn.innerText = originalText;
            messageDiv.innerText = "Request received! We will contact you shortly.";
            messageDiv.style.opacity = '1';
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                messageDiv.innerText = "";
            }, 5000);
            
        }, 1500);
    });

    // --- Simple Sticky Navbar Background Toggle ---
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            nav.style.boxShadow = "none";
        }
    });
});