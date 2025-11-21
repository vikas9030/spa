document.addEventListener("DOMContentLoaded", function() {

    // 1. Image Fallback Logic
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imgObj = new Image();
        imgObj.src = img.src;
        imgObj.onerror = () => {
            if (img.dataset.fallback) {
                img.src = img.dataset.fallback;
            }
        };
    });

    // 2. Carousel Logic
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    if (totalSlides > 0) {
        setInterval(nextSlide, 5000);
    }

    // 3. Scroll Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });

    // 4. Floating Button & Theme Logic
    const fabBtn = document.getElementById('fabBtn');
    const fabMenu = document.getElementById('fabMenu');
    const body = document.body;

    if (fabBtn && fabMenu) {
        fabBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            fabMenu.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!fabBtn.contains(e.target) && !fabMenu.contains(e.target)) {
                fabMenu.classList.remove('open');
            }
        });
    }

    // Global Functions (made accessible to window for HTML onclick attributes)
    window.setTheme = function(color) {
        document.documentElement.style.setProperty('--primary-color', color);
    };

    window.setMode = function(mode) {
        body.classList.remove('mode-light', 'mode-dark', 'mode-normal');
        body.classList.add(`mode-${mode}`);
    };

    // 5. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
        } else {
            nav.style.boxShadow = "var(--shadow)";
        }
    });

    // 6. Mobile Menu Logic (Consolidated & Fixed)
    const burger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            // Toggle Nav class
            nav.classList.toggle('nav-active');
            
            // Toggle Burger Animation class
            burger.classList.toggle('toggle');

            // Animate Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });
        });

        // Close Menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                
                // Reset animations
                navLinks.forEach((linkItem) => {
                    linkItem.style.animation = '';
                });
            });
        });
    }
});