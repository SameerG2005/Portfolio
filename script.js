document.addEventListener('DOMContentLoaded', () => {
    // --- Typing Animation for Hero Subheading ---
    const phrases = [
        "Cloud Computing Specialist.",
        "DevOps Automation Engineer.",
        "Building Scalable CI/CD Solutions.",
        "AWS Certified Professional."
    ];
    const typingElement = document.getElementById('animated-subheading');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            // Deleting state
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Typing state
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = 100;

        if (isDeleting) {
            typingSpeed /= 2; // Faster deletion
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // Pause at end of sentence
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next sentence
        }

        setTimeout(type, typingSpeed);
    }

    type();

    // --- Scroll-Based Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    // 1. Profile Text Fade-In
    const profileText = document.querySelector('.fade-in-text');
    const profileObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                profileObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    profileObserver.observe(profileText);

    // 2. Timeline Draw and Item Slide-In
    const timelineContainer = document.querySelector('.timeline-container');
    const timelineLine = document.querySelector('.timeline-line');
    const timelineItems = document.querySelectorAll('.timeline-item');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                timelineLine.classList.add('drawn');
                // Stagger the item animations
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, 500 + index * 300);
                });
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.2 });

    timelineObserver.observe(timelineContainer);

    // 3. Smooth Scroll for CTA
    document.querySelector('.cta-button').addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});