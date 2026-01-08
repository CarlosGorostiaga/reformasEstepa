/* =============================================
   ESTEPA REFORMAS - JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // =============================================
    // PRELOADER
    // =============================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('loaded');
        }, 800);
    });

    // =============================================
    // HEADER SCROLL EFFECT
    // =============================================
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // =============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                if (this.classList.contains('nav-link')) {
                    this.classList.add('active');
                }
            }
        });
    });

    // =============================================
    // ACTIVE NAV LINK ON SCROLL
    // =============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });

    // =============================================
    // ANIMATED COUNTER
    // =============================================
    const counters = document.querySelectorAll('.stat-number[data-target]');
    let countersAnimated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }

    // Intersection Observer for counters
    const statsSection = document.querySelector('.hero-stats');
    
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }

    // =============================================
    // HAMBURGER MENU (Mobile)
    // =============================================
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // =============================================
    // CONTACT FORM HANDLING
    // =============================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.phone) {
                alert('Por favor, completa al menos tu nombre y teléfono.');
                return;
            }

            // Create WhatsApp message
            let message = `¡Hola! Me gustaría solicitar información sobre vuestros servicios.\n\n`;
            message += `*Nombre:* ${data.name}\n`;
            message += `*Teléfono:* ${data.phone}\n`;
            
            if (data.email) {
                message += `*Email:* ${data.email}\n`;
            }
            
            if (data.service) {
                message += `*Servicio:* ${data.service}\n`;
            }
            
            if (data.message) {
                message += `*Mensaje:* ${data.message}\n`;
            }

            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            
            // Open WhatsApp with pre-filled message
            // Note: Replace 34600000000 with the actual phone number
            window.open(`https://wa.me/34600000000?text=${encodedMessage}`, '_blank');
            
            // Reset form
            this.reset();
            
            // Show success message
            alert('¡Gracias! Te redirigimos a WhatsApp para completar tu solicitud.');
        });
    }

    // =============================================
    // SCROLL REVEAL ANIMATIONS
    // =============================================
    const revealElements = document.querySelectorAll('.service-card, .project-card, .feature, .process-step');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    // =============================================
    // PROJECT CARDS - Show info on mobile
    // =============================================
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const info = card.querySelector('.project-info');
        
        if (window.matchMedia('(max-width: 768px)').matches && info) {
            info.style.transform = 'translateY(0)';
        }
    });

    // =============================================
    // PARALLAX EFFECT (subtle)
    // =============================================
    const heroPattern = document.querySelector('.hero-pattern');
    
    if (heroPattern && window.matchMedia('(min-width: 768px)').matches) {
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            heroPattern.style.transform = `translateY(${scrollY * 0.3}px)`;
        }, { passive: true });
    }

    // =============================================
    // HIDE SCROLL INDICATOR ON SCROLL
    // =============================================
    const scrollIndicator = document.querySelector('.hero-scroll');
    
    if (scrollIndicator) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 200) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '1';
            }
        }, { passive: true });
    }

    // =============================================
    // LAZY LOAD IMAGES (preparation for real images)
    // =============================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // =============================================
    // YEAR IN FOOTER (automatic)
    // =============================================
    const yearElement = document.querySelector('.footer-bottom p');
    
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }

});

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}
