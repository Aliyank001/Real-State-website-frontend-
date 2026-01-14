// ========================================
// LUXURY REAL ESTATE - JAVASCRIPT
// Gulf Countries Edition
// ========================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initFilters();
    initModal();
    initForms();
    initScrollAnimations();
    initAOS();
});

// ========== AOS ANIMATION LIBRARY ==========
function initAOS() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    AOS.init({
        duration: isMobile ? 600 : 1000,
        once: true,
        offset: isMobile ? 50 : 100,
        easing: 'ease-out-cubic',
        disable: false, // Enable on all devices
        startEvent: 'DOMContentLoaded',
        throttleDelay: 99,
        debounceDelay: 50
    });
}

// ========== NAVBAR FUNCTIONALITY ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ========== PROPERTY FILTERS ==========
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('.property-card');
    const locationFilter = document.getElementById('locationFilter');
    const priceFilter = document.getElementById('priceFilter');
    const typeFilter = document.getElementById('typeFilter');
    
    // Category filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            propertyCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    if (cardCategory === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
    
    // Dropdown filters (for demonstration - can be enhanced)
    if (locationFilter) {
        locationFilter.addEventListener('change', function() {
            console.log('Location filter changed:', this.value);
            // Add filtering logic here
        });
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', function() {
            console.log('Price filter changed:', this.value);
            // Add filtering logic here
        });
    }
    
    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            console.log('Type filter changed:', this.value);
            // Add filtering logic here
        });
    }
    
    // Location cards interaction
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach(card => {
        card.addEventListener('click', function() {
            locationCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            const location = this.getAttribute('data-location');
            console.log('Selected location:', location);
            // You can add map interaction here
        });
    });
}

// ========== MODAL FUNCTIONALITY ==========
function initModal() {
    const bookViewingBtn = document.getElementById('bookViewingBtn');
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    
    // Open modal
    if (bookViewingBtn) {
        bookViewingBtn.addEventListener('click', function() {
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            bookingModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    if (bookingModal) {
        bookingModal.addEventListener('click', function(e) {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
            bookingModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ========== FORM HANDLING ==========
function initForms() {
    const contactForm = document.getElementById('contactForm');
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                propertyType: document.getElementById('propertyType').value,
                message: document.getElementById('message').value
            };
            
            console.log('Contact form submitted:', formData);
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Booking form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            console.log('Booking form submitted');
            
            // Close modal
            const bookingModal = document.getElementById('bookingModal');
            bookingModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            bookingForm.reset();
        });
    }
    
    // Success message display
    function showSuccessMessage() {
        successMessage.classList.add('active');
        
        setTimeout(() => {
            successMessage.classList.remove('active');
        }, 3000);
    }
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // Parallax effect on hero (disabled on mobile for performance)
    const heroBackground = document.querySelector('.hero-background');
    
    if (!isMobile && heroBackground) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }
    
    // Counter animation for stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-value').forEach(stat => {
        statsObserver.observe(stat);
    });
}

// ========== COUNTER ANIMATION ==========
function animateValue(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const number = parseInt(text.replace(/\D/g, ''));
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const stepTime = 50;
    const steps = duration / stepTime;
    const increment = number / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current).toString();
        if (hasPlus) displayValue += '+';
        if (hasPercent) displayValue += '%';
        
        element.textContent = displayValue;
    }, stepTime);
}

// ========== PROPERTY CARD INTERACTIONS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Property card hover effects
    const propertyCards = document.querySelectorAll('.property-card');
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    propertyCards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.btn-outline');
        
        if (viewDetailsBtn) {
            viewDetailsBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const propertyTitle = card.querySelector('.property-title').textContent;
                console.log('Viewing details for:', propertyTitle);
                
                // You can add navigation to property detail page here
                alert(`Property Details:\n${propertyTitle}\n\nThis would navigate to the property detail page.`);
            });
        }
        
        // Add touch feedback on mobile
        if (isMobile) {
            card.addEventListener('touchstart', function() {
                this.style.transition = 'transform 0.1s';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        }
    });
    
    // Off-plan card interactions
    const offPlanCards = document.querySelectorAll('.off-plan-card');
    
    offPlanCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.btn-primary');
        
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const projectTitle = card.querySelector('h3').textContent;
                console.log('Learning more about:', projectTitle);
                
                // You can add navigation to project detail page here
                alert(`Off-Plan Project:\n${projectTitle}\n\nThis would navigate to the project detail page.`);
            });
        }
        
        // Add touch feedback on mobile
        if (isMobile) {
            card.addEventListener('touchstart', function() {
                this.style.transition = 'transform 0.1s';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        }
    });
});

// ========== IMAGE SLIDER (Simple Implementation) ==========
function initImageSlider() {
    const sliderBtns = document.querySelectorAll('.slider-btn');
    
    sliderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            
            const direction = this.classList.contains('prev') ? 'previous' : 'next';
            console.log('Slider navigation:', direction);
            
            // Add your image slider logic here
            // This is a placeholder for demonstration
        });
    });
}

// Initialize slider
document.addEventListener('DOMContentLoaded', initImageSlider);

// ========== PHONE NUMBER FORMATTING ==========
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
        // Remove all non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Format: +971 50 123 4567
        if (value.length > 0) {
            if (!value.startsWith('971')) {
                value = '971' + value;
            }
        }
        
        // Limit length
        if (value.length > 12) {
            value = value.substring(0, 12);
        }
        
        e.target.value = value;
    });
});

// ========== LOADING ANIMATION ==========
window.addEventListener('load', function() {
    // Add a fade-in effect for the page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== MICRO-INTERACTIONS ==========
// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple styles dynamically
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-secondary, .btn-outline {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== CONSOLE WELCOME MESSAGE ==========
console.log('%c🏆 Elite Gulf Properties', 'font-size: 24px; font-weight: bold; color: #D4AF37;');
console.log('%cLuxury Real Estate Platform', 'font-size: 14px; color: #0A1628;');
console.log('%c© 2026 Elite Gulf Properties. All rights reserved.', 'font-size: 12px; color: #6C757D;');

// ========== PERFORMANCE MONITORING ==========
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page load time: ${pageLoadTime}ms`);
        }, 0);
    });
}

// ========== EXPORT FUNCTIONS (if using modules) ==========
// export { initNavbar, initFilters, initModal, initForms, initScrollAnimations };
