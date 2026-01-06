// Global JavaScript functionality for ChickenCraft

class ChickenCraftApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupNavigation();
        this.setupPersistentCTA();
        this.setupReducedMotion();
        this.setupLazyLoading();
    }

    // Scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    // Only animate once
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll(`
            .fade-up, .fade-up-delay, .fade-up-delay-2,
            .scale-in, .slide-in, .stagger-1, .stagger-2, .stagger-3,
            .reveal-1, .reveal-2, .reveal-3, .reveal-left-1, .reveal-left-2, .reveal-left-3,
            .fade-reveal, .crossfade, .stagger-fade-1, .stagger-fade-2, .stagger-fade-3,
            .stagger-fade-4, .stagger-fade-5, .stagger-fade-6, .opacity-reveal,
            .sequential-reveal-1, .sequential-reveal-2, .sequential-reveal-3,
            .sequential-reveal-4, .sequential-reveal-5, .sequential-reveal-6,
            .layered-fade, .stagger-reveal-1, .stagger-reveal-2, .stagger-reveal-3,
            .stagger-reveal-4, .alternating-slide-1, .alternating-slide-2,
            .synchronized-reveal, .scroll-reveal
        `);

        animatedElements.forEach(el => observer.observe(el));
    }

    // Navigation functionality
    setupNavigation() {
        const nav = document.querySelector('.main-nav');
        let lastScrollY = window.scrollY;

        // Navbar scroll behavior
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                nav.style.background = 'rgba(250, 248, 245, 0.98)';
                nav.style.backdropFilter = 'blur(15px)';
            } else {
                nav.style.background = 'rgba(250, 248, 245, 0.95)';
                nav.style.backdropFilter = 'blur(10px)';
            }

            lastScrollY = currentScrollY;
        });

        // Mobile navigation toggle (if needed)
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');

        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }
    }

    // Persistent CTA behavior
    setupPersistentCTA() {
        const persistentCTA = document.querySelector('.persistent-cta');
        const forms = document.querySelectorAll('form');
        const steps = document.querySelectorAll('.step-card');

        if (!persistentCTA) return;

        // Reduce opacity during form focus
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    persistentCTA.style.opacity = '0.3';
                });
                
                input.addEventListener('blur', () => {
                    persistentCTA.style.opacity = '1';
                });
            });
        });

        // Reduce opacity during step focus
        steps.forEach(step => {
            step.addEventListener('mouseenter', () => {
                persistentCTA.style.opacity = '0.5';
            });
            
            step.addEventListener('mouseleave', () => {
                persistentCTA.style.opacity = '1';
            });
        });

        // Pause animations during rapid scroll
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            persistentCTA.style.animationPlayState = 'paused';
            
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                persistentCTA.style.animationPlayState = 'running';
            }, 150);
        });
    }

    // Reduced motion support
    setupReducedMotion() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01s');
            document.documentElement.style.setProperty('--transition-duration', '0.01s');
        }
    }

    // Lazy loading for images
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Smooth scroll for anchor links
    setupSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Utility method for adding hover effects
    addHoverEffects(selector, hoverClass = 'hover') {
        const elements = document.querySelectorAll(selector);
        
        elements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.classList.add(hoverClass);
            });
            
            element.addEventListener('mouseleave', () => {
                element.classList.remove(hoverClass);
            });
        });
    }

    // Utility method for staggered animations
    staggerAnimation(selector, delay = 100) {
        const elements = document.querySelectorAll(selector);
        
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChickenCraftApp();
});

// Utility functions for common interactions
const ChickenCraftUtils = {
    // Smooth reveal animation
    revealElement(element, delay = 0) {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    },

    // Add loading state to buttons
    setButtonLoading(button, loading = true) {
        if (loading) {
            button.classList.add('loading');
            button.disabled = true;
            button.innerHTML = '<span>Loading...</span>';
        } else {
            button.classList.remove('loading');
            button.disabled = false;
        }
    },

    // Show notification (simple implementation)
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    },

    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Export for use in other files
window.ChickenCraftUtils = ChickenCraftUtils;