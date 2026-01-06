// Home page specific functionality

class HomePage {
    constructor() {
        this.init();
    }

    init() {
        this.setupHeroParallax();
        this.setupRecipeCardHovers();
        this.setupCategoryGrid();
        this.setupProcessFlow();
        this.setupMasonryGrid();
        this.setupCTAInteractions();
    }

    // Hero section parallax effect
    setupHeroParallax() {
        const heroBackground = document.querySelector('.hero-background');
        const heroImage = document.querySelector('.hero-image-container');
        
        if (!heroBackground || !heroImage) return;

        const parallaxHandler = ChickenCraftUtils.throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            heroBackground.style.transform = `translateY(${rate}px)`;
        }, 16);

        window.addEventListener('scroll', parallaxHandler);

        // Hero image hover effect
        heroImage.addEventListener('mouseenter', () => {
            heroImage.style.transform = 'rotate(0deg) scale(1.02)';
        });

        heroImage.addEventListener('mouseleave', () => {
            heroImage.style.transform = 'rotate(2deg) scale(1)';
        });
    }

    // Recipe card interactions
    setupRecipeCardHovers() {
        const recipeCards = document.querySelectorAll('.recipe-card');
        
        recipeCards.forEach(card => {
            const image = card.querySelector('.recipe-image img');
            
            card.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.05)';
                }
                card.style.transform = 'translateY(-8px)';
            });
            
            card.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                card.style.transform = 'translateY(0)';
            });

            // Add click handler for recipe cards
            card.addEventListener('click', () => {
                // In a real app, this would navigate to the recipe detail page
                window.location.href = 'recipe-detail.html';
            });
        });
    }

    // Category grid interactions
    setupCategoryGrid() {
        const categoryCards = document.querySelectorAll('.category-card');
        
        categoryCards.forEach(card => {
            const image = card.querySelector('.category-image img');
            const overlay = card.querySelector('.category-overlay');
            
            card.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.1)';
                }
                if (overlay) {
                    overlay.style.background = 'linear-gradient(135deg, rgba(242, 128, 11, 0.8) 0%, rgba(249, 115, 22, 0.6) 100%)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                if (overlay) {
                    overlay.style.background = 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 100%)';
                }
            });

            // Add click handler
            card.addEventListener('click', () => {
                window.location.href = 'recipes.html';
            });
        });
    }

    // Process flow animations
    setupProcessFlow() {
        const processSteps = document.querySelectorAll('.process-step');
        const connectors = document.querySelectorAll('.process-connector');
        
        // Animate connectors on step hover
        processSteps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                const connector = connectors[index];
                if (connector) {
                    connector.style.background = 'linear-gradient(90deg, var(--primary-500), var(--accent-500))';
                    connector.style.transform = 'scaleX(1.1)';
                }
            });
            
            step.addEventListener('mouseleave', () => {
                const connector = connectors[index];
                if (connector) {
                    connector.style.background = 'linear-gradient(90deg, var(--primary-300), var(--accent-300))';
                    connector.style.transform = 'scaleX(1)';
                }
            });
        });

        // Progress animation on scroll
        const processSection = document.querySelector('.process-section');
        if (processSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateProcessFlow();
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(processSection);
        }
    }

    // Animate process flow
    animateProcessFlow() {
        const steps = document.querySelectorAll('.process-step');
        const connectors = document.querySelectorAll('.process-connector');
        
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateX(0)';
                
                // Animate connector after step
                if (connectors[index]) {
                    setTimeout(() => {
                        connectors[index].style.opacity = '1';
                        connectors[index].style.transform = 'scaleX(1)';
                    }, 200);
                }
            }, index * 300);
        });
    }

    // Masonry grid setup
    setupMasonryGrid() {
        const masonryItems = document.querySelectorAll('.masonry-item');
        
        masonryItems.forEach(item => {
            const image = item.querySelector('img');
            
            item.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.05)';
                }
                item.style.transform = 'translateY(-4px)';
            });
            
            item.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                item.style.transform = 'translateY(0)';
            });
        });

        // Staggered reveal animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const items = document.querySelectorAll('.masonry-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                        }, index * 100);
                    });
                }
            });
        }, { threshold: 0.3 });

        const masonryGrid = document.querySelector('.masonry-grid');
        if (masonryGrid) {
            observer.observe(masonryGrid);
        }
    }

    // CTA interactions
    setupCTAInteractions() {
        const ctaButtons = document.querySelectorAll('.primary-button, .secondary-button, .accent-button');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Add ripple effect
                this.createRippleEffect(e, button);
                
                // Handle different CTA actions
                const buttonText = button.textContent.trim();
                
                switch (buttonText) {
                    case 'Start Cooking Journey':
                        this.handleStartJourney();
                        break;
                    case 'View All Recipes':
                        window.location.href = 'recipes.html';
                        break;
                    case 'Explore Categories':
                        window.location.href = 'collections.html';
                        break;
                    case 'Start Your First Recipe':
                        window.location.href = 'recipe-detail.html';
                        break;
                    case 'Get Inspired':
                        this.handleGetInspired();
                        break;
                }
            });
        });
    }

    // Create ripple effect on button click
    createRippleEffect(event, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Handle start journey CTA
    handleStartJourney() {
        // Smooth scroll to featured recipes
        const featuredSection = document.querySelector('.featured-section');
        if (featuredSection) {
            featuredSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Show notification
        ChickenCraftUtils.showNotification('Welcome to your cooking journey!', 'success');
    }

    // Handle get inspired CTA
    handleGetInspired() {
        // Animate masonry items
        const masonryItems = document.querySelectorAll('.masonry-item');
        masonryItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    item.style.transform = 'scale(1)';
                }, 200);
            }, index * 50);
        });
        
        ChickenCraftUtils.showNotification('Explore our recipe gallery!', 'info');
    }
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize home page functionality
document.addEventListener('DOMContentLoaded', () => {
    new HomePage();
});