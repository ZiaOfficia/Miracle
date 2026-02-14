// ========== PERFORMANCE OPTIMIZATIONS ==========

const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

const debounce = (func, delay) => {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
};

// ========== MODAL CONTROLS ==========
window.openModal = () => {
    document.getElementById('modalOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';
};

window.closeModal = () => {
    document.getElementById('modalOverlay').style.display = 'none';
    document.body.style.overflow = 'auto';
};

// Floating mobile CTA controls
window.closeFloatingCTA = () => {
    const floatingCTA = document.getElementById('floatingCTA');
    const popup = floatingCTA.querySelector('.floating-cta-popup');
    popup.classList.remove('visible');
    popup.style.display = 'none';
};

window.showFloatingCTA = () => {
    const floatingCTA = document.getElementById('floatingCTA');
    const popup = floatingCTA.querySelector('.floating-cta-popup');
    popup.classList.add('visible');
    popup.style.display = 'flex';
};

// Newsletter form handler
window.handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const statusMsg = document.getElementById('statusMsg');
    
    statusMsg.textContent = '✓ Thank you for subscribing!';
    statusMsg.style.display = 'block';
    statusMsg.classList.add('success');
    
    setTimeout(() => {
        event.target.reset();
        statusMsg.style.display = 'none';
        statusMsg.classList.remove('success');
    }, 3000);
};

// Close modal on outside click
document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') {
        window.closeModal();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('modalOverlay').style.display === 'flex') {
        window.closeModal();
    }
});

// ========== HEADER & NAVIGATION ==========
const headerEl = document.getElementById('header');
const heroEl = document.querySelector('.hero');
const searchSectionEl = document.querySelector('.search-section');
const scrollIndicatorEl = document.querySelector('.scroll-indicator');

// Throttled scroll listener for parallax and blur effects
window.addEventListener('scroll', throttle(() => {
    const scrolled = window.scrollY > 50;
    headerEl.classList.toggle('scrolled', scrolled);
    headerEl.classList.toggle('transparent', !scrolled);
    
    if (window.scrollY > 50) {
        headerEl.classList.remove('nav-open');
    }
    
    // Hero blur effect on scroll
    const heroHeight = heroEl.offsetHeight;
    const scrollPercent = Math.min(window.scrollY / (heroHeight * 0.6), 1);
    
    // Apply blur effect
    const blurAmount = scrollPercent * 8;
    heroEl.style.filter = `blur(${blurAmount}px)`;
    
    // Fade out hero content
    const contentOpacity = Math.max(1 - scrollPercent * 1.2, 0);
    const heroContent = heroEl.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = contentOpacity;
    }
    
    // Hide scroll indicator
    if (scrollIndicatorEl) {
        scrollIndicatorEl.style.opacity = Math.max(1 - scrollPercent * 2, 0);
        scrollIndicatorEl.style.pointerEvents = scrollPercent > 0.3 ? 'none' : 'auto';
    }
    
    // Smooth form entrance
    if (searchSectionEl) {
        searchSectionEl.style.opacity = Math.min((window.scrollY - 100) / 300, 1);
    }
    
    // Show floating mobile CTA after scrolling
    const floatingCTA = document.getElementById('floatingCTA');
    const popup = floatingCTA?.querySelector('.floating-cta-popup');
    if (floatingCTA && popup) {
        if (window.scrollY > 500) {
            if (!popup.classList.contains('visible')) {
                showFloatingCTA();
            }
        }
    }
}, 16));

// Mobile Navigation Toggle
window.toggleNav = () => {
    headerEl.classList.toggle('nav-open');
};

// Close mobile nav on resize
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 968) {
        headerEl.classList.remove('nav-open');
    }
}, 250));

// Close mobile nav on outside click
document.addEventListener('click', (e) => {
    if (!headerEl.contains(e.target) && headerEl.classList.contains('nav-open')) {
        headerEl.classList.remove('nav-open');
    }
});

// ========== SMOOTH SCROLL FOR NAV LINKS ==========
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = headerEl.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            headerEl.classList.remove('nav-open');
        }
    });
});

// ========== COUNTER ANIMATION FOR STATS ==========
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                entry.target.classList.add('counted');
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
};

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observeElements = () => {
    const elements = document.querySelectorAll('.property-card, .service-card, .testimonial-card, .amenity-card, .process-card, .gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// ========== GOOGLE FORM INTEGRATION PLACEHOLDER ==========
// NOTE: The Google Form is embedded via iframe in the HTML
// When you have your Google Form link:
// 1. Replace the src URL in the iframe element in index.html
// 2. The form data will be submitted directly to Google Sheets
// 3. No additional JavaScript code needed for form submission

// ========== STATUS MESSAGE ==========
const showStatus = (msg, isError = false) => {
    const el = document.getElementById('statusMsg');
    if (!el) return;
    
    el.textContent = msg;
    el.style.display = 'block';
    el.style.background = isError 
        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
        : 'linear-gradient(135deg, #d4af37 0%, #c5a028 100%)';
    
    setTimeout(() => {
        el.style.display = 'none';
    }, 4000);
};

// ========== MODAL FORM SUBMISSION ==========
const handleContactForm = (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('formSubmitBtn');
    if (!btn) return;
    
    btn.disabled = true;
    btn.textContent = "Sending...";

    // Simulate form submission
    setTimeout(() => {
        showStatus("Thank you! We'll contact you within 24 hours.");
        window.closeModal();
        e.target.reset();
        btn.disabled = false;
        btn.textContent = "Submit Inquiry";
    }, 800);
};

// ========== IMAGE FALLBACK HANDLER ==========
document.addEventListener('error', (event) => {
    if (event.target.tagName === 'IMG' && event.target.dataset.fallback) {
        event.target.src = event.target.dataset.fallback;
    }
}, true);

// ========== INITIALIZATION ==========
const init = () => {
    // Attach form handlers
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Initialize animations
    observeElements();
    animateCounters();
    
    console.log('%c Miracle Home ', 'background: linear-gradient(135deg, #d4af37 0%, #c5a028 100%); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
    console.log('%c Luxury Real Estate Platform - Optimized ', 'color: #2c2c2c; font-size: 14px; font-weight: 500;');
};

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
