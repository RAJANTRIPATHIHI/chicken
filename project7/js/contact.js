// Contact page specific functionality

class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactForm();
        this.setupContactCards();
        this.setupPhoneInteraction();
        this.setupAvailabilityEffects();
        this.setupTrustAnimations();
    }

    // Contact form functionality
    setupContactForm() {
        const form = document.querySelector('#contactForm');
        const inputs = form.querySelectorAll('input, select, textarea');
        const submitButton = form.querySelector('.submit-button');
        
        // Form validation and interactions
        inputs.forEach(input => {
            // Focus effects
            input.addEventListener('focus', () => {
                input.style.borderColor = 'var(--primary-500)';
                input.style.boxShadow = '0 0 0 3px rgba(242, 128, 11, 0.1)';
                
                // Reduce persistent CTA opacity
                const persistentCTA = document.querySelector('.persistent-cta');
                if (persistentCTA) {
                    persistentCTA.style.opacity = '0.3';
                }
            });
            
            input.addEventListener('blur', () => {
                if (input.value) {
                    input.style.borderColor = 'var(--success-400)';
                    input.style.boxShadow = '0 0 0 3px rgba(34, 197, 94, 0.1)';
                } else {
                    input.style.borderColor = 'var(--neutral-300)';
                    input.style.boxShadow = 'none';
                }
                
                // Restore persistent CTA opacity
                const persistentCTA = document.querySelector('.persistent-cta');
                if (persistentCTA) {
                    persistentCTA.style.opacity = '1';
                }
            });
            
            // Real-time validation
            input.addEventListener('input', () => {
                this.validateField(input);
            });
        });
        
        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form, submitButton);
        });
    }

    // Contact cards interactions
    setupContactCards() {
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            const button = card.querySelector('.card-button');
            
            // Hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
                card.style.boxShadow = 'var(--shadow-xl)';
                
                // Animate icon
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = 'var(--shadow-md)';
                
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
            
            // Button interactions
            if (button) {
                button.addEventListener('click', () => {
                    const cardTitle = card.querySelector('h3').textContent;
                    this.handleCardAction(cardTitle, button);
                });
            }
        });
    }

    // Phone interaction effects
    setupPhoneInteraction() {
        const phoneNumber = document.querySelector('.phone-number');
        const contactHighlight = document.querySelector('.contact-highlight');
        
        if (phoneNumber) {
            phoneNumber.addEventListener('click', () => {
                // Create ripple effect
                this.createPhoneRipple(phoneNumber);
                
                // In a real app, this would initiate a call
                ChickenCraftUtils.showNotification('Initiating call to our chef hotline...', 'info');
                
                // Simulate call connection
                setTimeout(() => {
                    ChickenCraftUtils.showNotification('📞 Connecting you now!', 'success');
                }, 1500);
            });
            
            // Hover effects
            phoneNumber.addEventListener('mouseenter', () => {
                phoneNumber.style.transform = 'scale(1.05)';
                phoneNumber.style.color = 'var(--accent-600)';
            });
            
            phoneNumber.addEventListener('mouseleave', () => {
                phoneNumber.style.transform = 'scale(1)';
                phoneNumber.style.color = 'var(--primary-600)';
            });
        }
        
        // Breathing animation control
        if (contactHighlight) {
            contactHighlight.addEventListener('mouseenter', () => {
                contactHighlight.style.animationPlayState = 'paused';
            });
            
            contactHighlight.addEventListener('mouseleave', () => {
                contactHighlight.style.animationPlayState = 'running';
            });
        }
    }

    // Availability section effects
    setupAvailabilityEffects() {
        const availabilityItems = document.querySelectorAll('.availability-item');
        
        availabilityItems.forEach(item => {
            const icon = item.querySelector('.availability-icon');
            
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-2px)';
                item.style.boxShadow = 'var(--shadow-md)';
                
                if (icon) {
                    icon.style.transform = 'scale(1.1)';
                    icon.style.background = 'var(--primary-200)';
                }
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
                item.style.boxShadow = 'var(--shadow-sm)';
                
                if (icon) {
                    icon.style.transform = 'scale(1)';
                    icon.style.background = 'var(--primary-100)';
                }
            });
        });
    }

    // Trust section animations
    setupTrustAnimations() {
        const statItems = document.querySelectorAll('.stat-item');
        
        // Animate numbers on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStatNumbers();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const trustSection = document.querySelector('.trust-section');
        if (trustSection) {
            observer.observe(trustSection);
        }
        
        // Hover effects on stats
        statItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const number = item.querySelector('.stat-number');
                if (number) {
                    number.style.transform = 'scale(1.1)';
                    number.style.color = 'var(--accent-600)';
                }
            });
            
            item.addEventListener('mouseleave', () => {
                const number = item.querySelector('.stat-number');
                if (number) {
                    number.style.transform = 'scale(1)';
                    number.style.color = 'var(--primary-600)';
                }
            });
        });
    }

    // Validate form field
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Validation rules
        switch (field.type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(value);
                message = 'Please enter a valid email address';
                break;
            case 'text':
                if (field.name === 'name') {
                    isValid = value.length >= 2;
                    message = 'Name must be at least 2 characters';
                }
                break;
            case 'textarea':
                isValid = value.length >= 10;
                message = 'Message must be at least 10 characters';
                break;
        }
        
        // Apply validation styling
        if (value && !isValid) {
            field.style.borderColor = 'var(--error-500)';
            field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
            
            // Add error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = `
                color: var(--error-600);
                font-size: 0.85rem;
                margin-top: 0.25rem;
            `;
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        } else if (value) {
            field.style.borderColor = 'var(--success-400)';
            field.style.boxShadow = '0 0 0 3px rgba(34, 197, 94, 0.1)';
        }
        
        return isValid;
    }

    // Handle form submission
    handleFormSubmission(form, button) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate all fields
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input) || !input.value.trim()) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            ChickenCraftUtils.showNotification('Please fill in all required fields correctly', 'error');
            return;
        }
        
        // Show loading state
        ChickenCraftUtils.setButtonLoading(button, true);
        
        // Simulate form submission
        setTimeout(() => {
            // Reset form
            form.reset();
            inputs.forEach(input => {
                input.style.borderColor = 'var(--neutral-300)';
                input.style.boxShadow = 'none';
            });
            
            // Reset button
            ChickenCraftUtils.setButtonLoading(button, false);
            button.innerHTML = 'Message Sent! ✓';
            button.style.background = 'var(--success-500)';
            
            // Show success message
            ChickenCraftUtils.showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset button after delay
            setTimeout(() => {
                button.innerHTML = 'Send Message';
                button.style.background = 'linear-gradient(135deg, var(--primary-500), var(--accent-500))';
            }, 3000);
            
            // Log form data (in real app, this would be sent to server)
            console.log('Form submitted:', data);
            
        }, 2000);
    }

    // Handle contact card actions
    handleCardAction(cardTitle, button) {
        // Add click animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        switch (cardTitle) {
            case 'Recipe Consultation':
                this.scheduleConsultation();
                break;
            case 'Cooking Classes':
                this.viewCookingClasses();
                break;
            case 'Ingredient Sourcing':
                this.getIngredientHelp();
                break;
            case 'Custom Recipes':
                this.requestCustomRecipe();
                break;
        }
    }

    // Schedule consultation
    scheduleConsultation() {
        const modal = this.createModal(
            'Schedule Recipe Consultation',
            'Our expert chefs are available for personalized cooking consultations. Choose your preferred time slot.',
            [
                { text: 'Book Now', action: () => {
                    ChickenCraftUtils.showNotification('Redirecting to booking system...', 'info');
                    // In real app: window.location.href = 'booking-system-url';
                }},
                { text: 'Call Instead', action: () => {
                    ChickenCraftUtils.showNotification('📞 Calling chef hotline...', 'info');
                }}
            ]
        );
        
        document.body.appendChild(modal);
        setTimeout(() => modal.style.opacity = '1', 10);
    }

    // View cooking classes
    viewCookingClasses() {
        ChickenCraftUtils.showNotification('Loading available cooking classes...', 'info');
        
        setTimeout(() => {
            const modal = this.createModal(
                'Virtual Cooking Classes',
                'Join our interactive online cooking classes and learn from professional chefs in real-time.',
                [
                    { text: 'View Schedule', action: () => {
                        ChickenCraftUtils.showNotification('Opening class schedule...', 'info');
                    }},
                    { text: 'Learn More', action: () => {
                        ChickenCraftUtils.showNotification('More information coming soon!', 'info');
                    }}
                ]
            );
            
            document.body.appendChild(modal);
            setTimeout(() => modal.style.opacity = '1', 10);
        }, 1000);
    }

    // Get ingredient help
    getIngredientHelp() {
        const modal = this.createModal(
            'Ingredient Sourcing Help',
            'Having trouble finding specific ingredients? Our team can help you locate specialty items or suggest alternatives.',
            [
                { text: 'Get Help Now', action: () => {
                    // Scroll to contact form
                    document.querySelector('#contactForm').scrollIntoView({ behavior: 'smooth' });
                    document.querySelector('#subject').value = 'ingredient-questions';
                    ChickenCraftUtils.showNotification('Contact form ready for your ingredient question!', 'success');
                }},
                { text: 'Browse Alternatives', action: () => {
                    ChickenCraftUtils.showNotification('Ingredient alternatives guide coming soon!', 'info');
                }}
            ]
        );
        
        document.body.appendChild(modal);
        setTimeout(() => modal.style.opacity = '1', 10);
    }

    // Request custom recipe
    requestCustomRecipe() {
        const modal = this.createModal(
            'Custom Recipe Request',
            'Tell us about your dietary preferences, available ingredients, and cooking goals. We\'ll create a personalized recipe just for you!',
            [
                { text: 'Start Request', action: () => {
                    // Scroll to contact form and pre-fill
                    document.querySelector('#contactForm').scrollIntoView({ behavior: 'smooth' });
                    document.querySelector('#subject').value = 'other';
                    document.querySelector('#message').value = 'I would like to request a custom chicken recipe. Here are my preferences:\n\nDietary restrictions:\nAvailable ingredients:\nCooking experience level:\nPreferred cooking time:\n\nAdditional notes:';
                    ChickenCraftUtils.showNotification('Custom recipe form ready!', 'success');
                }}
            ]
        );
        
        document.body.appendChild(modal);
        setTimeout(() => modal.style.opacity = '1', 10);
    }

    // Create modal utility
    createModal(title, content, buttons) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const buttonHTML = buttons.map(btn => 
            `<button class="modal-btn" style="padding: 0.75rem 1.5rem; margin: 0 0.5rem; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600; background: var(--primary-500); color: white;">${btn.text}</button>`
        ).join('');
        
        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 500px; width: 90%; text-align: center;">
                <h3 style="color: var(--neutral-800); margin-bottom: 1rem;">${title}</h3>
                <p style="color: var(--neutral-600); margin-bottom: 2rem; line-height: 1.6;">${content}</p>
                <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 0.5rem;">
                    ${buttonHTML}
                    <button class="modal-close" style="padding: 0.75rem 1.5rem; border: 2px solid var(--neutral-300); background: white; color: var(--neutral-700); border-radius: 0.5rem; cursor: pointer;">Close</button>
                </div>
            </div>
        `;
        
        // Add event listeners
        const modalButtons = modal.querySelectorAll('.modal-btn');
        modalButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                buttons[index].action();
                this.closeModal(modal);
            });
        });
        
        modal.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
        
        return modal;
    }

    // Close modal
    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    }

    // Create phone ripple effect
    createPhoneRipple(element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        ripple.style.cssText = `
            position: absolute;
            width: 100px;
            height: 100px;
            background: rgba(242, 128, 11, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: phoneRipple 1s ease-out;
            pointer-events: none;
            left: 50%;
            top: 50%;
            margin-left: -50px;
            margin-top: -50px;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 1000);
    }

    // Animate stat numbers
    animateStatNumbers() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalText = stat.textContent;
            const hasPlus = finalText.includes('+');
            const number = parseInt(finalText.replace(/[^\d]/g, ''));
            
            if (isNaN(number)) return;
            
            let current = 0;
            const increment = number / 50; // 50 steps
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    current = number;
                    clearInterval(timer);
                }
                
                stat.textContent = Math.floor(current) + (hasPlus ? '+' : '') + (finalText.includes('/') ? '/7' : '');
            }, 40);
        });
    }
}

// Add CSS for phone ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes phoneRipple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize contact page functionality
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
});