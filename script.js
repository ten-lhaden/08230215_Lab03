// LIGHT / DARK MODE TOGGLE
const modeToggle = document.getElementById('modeToggle');
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        modeToggle.textContent = '☀️ Light Mode';
    } else {
        modeToggle.textContent = '🌙 Dark Mode';
    }
});

// Optional: Remember mode using localStorage
if(localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    modeToggle.textContent = '☀️ Light Mode';
}

modeToggle.addEventListener('click', () => {
    if(document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});


// FADE-IN SECTIONS ON SCROLL

const faders = document.querySelectorAll('.fade');

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});


// CONTACT FORM SUBMISSION FEEDBACK

const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e){
        e.preventDefault(); // prevent actual form submission
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
    });
}
