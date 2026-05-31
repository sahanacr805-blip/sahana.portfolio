// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.page-section');
const navbar = document.querySelector('.navbar');

// Toggle Mobile Menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Navigation Logic (SPA style)
function navigateTo(sectionId) {
    // Update active nav link
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-link') === sectionId) {
            item.classList.add('active');
        }
    });

    // Update active section with animation
    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.add('active');
            // Reset scroll position when changing pages
            window.scrollTo(0, 0);
        } else {
            section.classList.remove('active');
        }
    });

    // Close mobile menu if open
    if (navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
}

// Add click listeners to nav links
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = item.getAttribute('data-link');
        navigateTo(sectionId);
        
        // Update URL hash without jumping
        history.pushState(null, null, `#${sectionId}`);
    });
});

// Handle initial load based on URL hash
window.addEventListener('load', () => {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
});

// Typing Effect
const typingText = document.querySelector('.typing-text');
const words = ['Developer', 'Designer', 'Problem Solver', 'Freelancer'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 100 : 200;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect
setTimeout(typeEffect, 1000);

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
