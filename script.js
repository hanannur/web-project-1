/* 
    STUDENT PORTFOLIO - JAVASCRIPT
    Interactivity and Animations
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOBILE MENU TOGGLE
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = mobileMenu.querySelector('i');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle Icon (Menu to Close)
        if (navLinks.classList.contains('active')) {
            menuIcon.className = 'bx bx-x';
        } else {
            menuIcon.className = 'bx bx-menu';
        }
    });

    // Close menu when a link is clicked (Mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.className = 'bx bx-menu';
        });
    });

    // 2. ACTIVE LINK HIGHLIGHTING ON SCROLL
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // 3. SCROLL REVEAL ANIMATION
    // This adds the 'active' class to elements with 'reveal' class when they enter the viewport
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150; // Trigger point
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // Call on scroll
    window.addEventListener('scroll', reveal);
    // Initial call to check elements on page load
    reveal();

    // 4. CONTACT FORM SUBMISSION (DEMO)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // In a real application, you would send the data to a server here
            alert('Thank you for your message! This is a demo, so no actual email was sent.');
            contactForm.reset();
        });
    }

    // 5. SMOOTH SCROLLING (Already handled by CSS but JS provides fallback)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Header offset
                    behavior: 'smooth'
                });
            }
        });
    });
});
