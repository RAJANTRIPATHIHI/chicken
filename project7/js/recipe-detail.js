// Recipe detail page specific functionality

class RecipeDetailPage {
    constructor() {
        this.currentStep = 0;
        this.totalSteps = 0;
        this.init();
    }

    init() {
        this.setupHeaderEffects();
        this.setupUtilityButtons();
        this.setupIngredientInteractions();
        this.setupStepFlow();
        this.setupTipsCards();
        this.setupServingAdjustment();
        this.setupProgressTracking();
    }

    // Header effects and utilities
    setupHeaderEffects() {
        const headerImage = document.querySelector('.header-image');
        const headerContent = document.querySelector('.header-content');
        
        // Parallax effect on scroll
        const parallaxHandler = ChickenCraftUtils.throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            if (headerImage) {
                headerImage.style.transform = `translateY(${rate}px)`;
            }
            
            // Fade header content on scroll
            if (headerContent) {
                const opacity = Math.max(0, 1 - scrolled / 300);
                headerContent.style.opacity = opacity;
            }
        }, 16);

        window.addEventListener('scroll', parallaxHandler);
    }

    // Utility button functionality
    setupUtilityButtons() {
        const saveButton = document.querySelector('.utility-btn:nth-child(1)');
        const shareButton = document.querySelector('.utility-btn:nth-child(2)');
        const printButton = document.querySelector('.utility-btn:nth-child(3)');

        if (saveButton) {
            saveButton.addEventListener('click', () => {
                this.toggleSaveRecipe(saveButton);
            });
        }

        if (shareButton) {
            shareButton.addEventListener('click', () => {
                this.shareRecipe();
            });
        }

        if (printButton) {
            printButton.addEventListener('click', () => {
                this.printRecipe();
            });
        }
    }

    // Ingredient interactions
    setupIngredientInteractions() {
        const ingredientItems = document.querySelectorAll('.ingredient-item');
        
        ingredientItems.forEach(item => {
            // Click to check off ingredients
            item.addEventListener('click', () => {
                item.classList.toggle('checked');
                
                if (item.classList.contains('checked')) {
                    item.style.opacity = '0.6';
                    item.style.textDecoration = 'line-through';
                    item.style.background = 'var(--success-50)';
                } else {
                    item.style.opacity = '1';
                    item.style.textDecoration = 'none';
                    item.style.background = 'transparent';
                }
                
                this.updateIngredientProgress();
            });

            // Hover effects
            item.addEventListener('mouseenter', () => {
                if (!item.classList.contains('checked')) {
                    item.style.background = 'var(--primary-50)';
                    item.style.transform = 'translateX(4px)';
                }
            });

            item.addEventListener('mouseleave', () => {
                if (!item.classList.contains('checked')) {
                    item.style.background = 'transparent';
                    item.style.transform = 'translateX(0)';
                }
            });
        });

        // Shopping list button
        const shoppingButton = document.querySelector('.ingredients-cta .accent-button');
        if (shoppingButton) {
            shoppingButton.addEventListener('click', () => {
                this.addToShoppingList();
            });
        }
    }

    // Step flow functionality
    setupStepFlow() {
        const stepCards = document.querySelectorAll('.step-card');
        this.totalSteps = stepCards.length;
        
        stepCards.forEach((card, index) => {
            // Click to mark step as complete
            card.addEventListener('click', () => {
                this.toggleStepComplete(card, index);
            });

            // Hover effects
            card.addEventListener('mouseenter', () => {
                card.style.background = 'var(--primary-50)';
                card.style.borderLeftColor = 'var(--primary-500)';
                card.style.transform = 'translateX(8px)';
            });

            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('completed')) {
                    card.style.background = 'var(--neutral-50)';
                    card.style.borderLeftColor = 'var(--primary-300)';
                    card.style.transform = 'translateX(0)';
                }
            });
        });

        // Complete recipe button
        const completeButton = document.querySelector('.steps-cta .primary-button');
        if (completeButton) {
            completeButton.addEventListener('click', () => {
                this.markRecipeComplete();
            });
        }
    }

    // Tips cards interactions
    setupTipsCards() {
        const tipCards = document.querySelectorAll('.tip-card');
        
        tipCards.forEach(card => {
            card.addEventListener('click', () => {
                this.expandTip(card);
            });

            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px) scale(1.02)';
                card.style.boxShadow = 'var(--shadow-xl)';
            });

            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('expanded')) {
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.boxShadow = 'var(--shadow-md)';
                }
            });
        });
    }

    // Serving adjustment
    setupServingAdjustment() {
        const adjustButton = document.querySelector('.meta-cta .secondary-button');
        
        if (adjustButton) {
            adjustButton.addEventListener('click', () => {
                this.showServingAdjustment();
            });
        }
    }

    // Progress tracking
    setupProgressTracking() {
        this.createProgressIndicator();
        this.updateProgress();
    }

    // Toggle save recipe
    toggleSaveRecipe(button) {
        const isSaved = button.classList.contains('saved');
        
        if (isSaved) {
            button.classList.remove('saved');
            button.innerHTML = '❤️ Save';
            button.style.background = 'rgba(255, 255, 255, 0.9)';
            ChickenCraftUtils.showNotification('Recipe removed from favorites', 'info');
        } else {
            button.classList.add('saved');
            button.innerHTML = '💖 Saved';
            button.style.background = 'var(--error-100)';
            button.style.color = 'var(--error-700)';
            ChickenCraftUtils.showNotification('Recipe saved to favorites!', 'success');
        }
    }

    // Share recipe
    shareRecipe() {
        if (navigator.share) {
            navigator.share({
                title: document.querySelector('.recipe-title').textContent,
                text: document.querySelector('.recipe-description').textContent,
                url: window.location.href
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                ChickenCraftUtils.showNotification('Recipe link copied to clipboard!', 'success');
            });
        }
    }

    // Print recipe
    printRecipe() {
        // Create print-friendly version
        const printWindow = window.open('', '_blank');
        const recipeTitle = document.querySelector('.recipe-title').textContent;
        const recipeDescription = document.querySelector('.recipe-description').textContent;
        const ingredients = Array.from(document.querySelectorAll('.ingredient-item')).map(item => item.textContent).join('\n');
        const steps = Array.from(document.querySelectorAll('.step-content')).map((step, index) => `${index + 1}. ${step.querySelector('p').textContent}`).join('\n\n');
        
        printWindow.document.write(`
            <html>
                <head>
                    <title>${recipeTitle}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 40px; }
                        h1 { color: #f2800b; }
                        .section { margin: 30px 0; }
                        .ingredients { white-space: pre-line; }
                        .steps { white-space: pre-line; }
                    </style>
                </head>
                <body>
                    <h1>${recipeTitle}</h1>
                    <p>${recipeDescription}</p>
                    <div class="section">
                        <h2>Ingredients</h2>
                        <div class="ingredients">${ingredients}</div>
                    </div>
                    <div class="section">
                        <h2>Instructions</h2>
                        <div class="steps">${steps}</div>
                    </div>
                </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
        
        ChickenCraftUtils.showNotification('Recipe prepared for printing', 'info');
    }

    // Update ingredient progress
    updateIngredientProgress() {
        const totalIngredients = document.querySelectorAll('.ingredient-item').length;
        const checkedIngredients = document.querySelectorAll('.ingredient-item.checked').length;
        const progress = (checkedIngredients / totalIngredients) * 100;
        
        // Update progress indicator if it exists
        const progressBar = document.querySelector('.ingredient-progress');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        
        if (progress === 100) {
            ChickenCraftUtils.showNotification('All ingredients ready! 🎉', 'success');
        }
    }

    // Toggle step complete
    toggleStepComplete(card, index) {
        const isCompleted = card.classList.contains('completed');
        
        if (isCompleted) {
            card.classList.remove('completed');
            card.style.background = 'var(--neutral-50)';
            card.style.borderLeftColor = 'var(--primary-300)';
            this.currentStep = Math.max(0, this.currentStep - 1);
        } else {
            card.classList.add('completed');
            card.style.background = 'var(--success-50)';
            card.style.borderLeftColor = 'var(--success-500)';
            
            // Add checkmark
            const stepNumber = card.querySelector('.step-number');
            stepNumber.innerHTML = '✓';
            stepNumber.style.background = 'var(--success-500)';
            
            this.currentStep = Math.max(this.currentStep, index + 1);
            
            ChickenCraftUtils.showNotification(`Step ${index + 1} completed!`, 'success');
        }
        
        this.updateProgress();
    }

    // Expand tip
    expandTip(card) {
        const isExpanded = card.classList.contains('expanded');
        
        // Close all other expanded tips
        document.querySelectorAll('.tip-card.expanded').forEach(tip => {
            if (tip !== card) {
                tip.classList.remove('expanded');
                tip.style.transform = 'translateY(0) scale(1)';
            }
        });
        
        if (isExpanded) {
            card.classList.remove('expanded');
            card.style.transform = 'translateY(0) scale(1)';
        } else {
            card.classList.add('expanded');
            card.style.transform = 'translateY(-4px) scale(1.05)';
            card.style.zIndex = '10';
            
            // Add expanded content (simulation)
            const existingExpanded = card.querySelector('.expanded-content');
            if (!existingExpanded) {
                const expandedContent = document.createElement('div');
                expandedContent.className = 'expanded-content';
                expandedContent.innerHTML = '<p style="margin-top: 1rem; font-size: 0.9rem; color: var(--neutral-600);">Additional detailed information about this tip would appear here in a real application.</p>';
                card.appendChild(expandedContent);
            }
        }
    }

    // Show serving adjustment modal
    showServingAdjustment() {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.className = 'serving-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 400px; width: 90%;">
                <h3 style="margin-bottom: 1rem;">Adjust Servings</h3>
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                    <button id="decrease" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--primary-500); background: white; color: var(--primary-500); font-size: 1.2rem; cursor: pointer;">-</button>
                    <span id="serving-count" style="font-size: 1.5rem; font-weight: 600; min-width: 60px; text-align: center;">4</span>
                    <button id="increase" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--primary-500); background: var(--primary-500); color: white; font-size: 1.2rem; cursor: pointer;">+</button>
                </div>
                <div style="display: flex; gap: 1rem;">
                    <button id="cancel" style="flex: 1; padding: 0.75rem; border: 2px solid var(--neutral-300); background: white; border-radius: 0.5rem; cursor: pointer;">Cancel</button>
                    <button id="apply" style="flex: 1; padding: 0.75rem; border: none; background: var(--primary-500); color: white; border-radius: 0.5rem; cursor: pointer;">Apply</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Add event listeners
        let servings = 4;
        const servingCount = modal.querySelector('#serving-count');
        
        modal.querySelector('#decrease').addEventListener('click', () => {
            if (servings > 1) {
                servings--;
                servingCount.textContent = servings;
            }
        });
        
        modal.querySelector('#increase').addEventListener('click', () => {
            if (servings < 12) {
                servings++;
                servingCount.textContent = servings;
            }
        });
        
        modal.querySelector('#cancel').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#apply').addEventListener('click', () => {
            this.adjustServings(servings);
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // Close modal
    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }

    // Adjust servings
    adjustServings(newServings) {
        const ratio = newServings / 4; // Original recipe serves 4
        const amounts = document.querySelectorAll('.amount');
        
        amounts.forEach(amount => {
            const originalText = amount.textContent;
            const number = parseFloat(originalText);
            
            if (!isNaN(number)) {
                const newAmount = (number * ratio).toFixed(1);
                const unit = originalText.replace(number.toString(), '').trim();
                amount.textContent = `${newAmount} ${unit}`;
                
                // Highlight changed amounts
                amount.style.background = 'var(--warning-100)';
                amount.style.padding = '0.25rem 0.5rem';
                amount.style.borderRadius = '0.25rem';
                
                setTimeout(() => {
                    amount.style.background = 'transparent';
                }, 2000);
            }
        });
        
        // Update serving count in meta
        const servingValue = document.querySelector('.meta-value');
        if (servingValue && servingValue.textContent.includes('people')) {
            servingValue.textContent = `${newServings} people`;
        }
        
        ChickenCraftUtils.showNotification(`Recipe adjusted for ${newServings} servings`, 'success');
    }

    // Create progress indicator
    createProgressIndicator() {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'recipe-progress';
        progressContainer.style.cssText = `
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--neutral-200);
            z-index: 999;
            transition: opacity 0.3s ease;
        `;
        
        const progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';
        progressBar.style.cssText = `
            height: 100%;
            background: linear-gradient(90deg, var(--primary-500), var(--accent-500));
            width: 0%;
            transition: width 0.3s ease;
        `;
        
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);
    }

    // Update progress
    updateProgress() {
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            const progress = (this.currentStep / this.totalSteps) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    // Mark recipe complete
    markRecipeComplete() {
        const completedSteps = document.querySelectorAll('.step-card.completed').length;
        
        if (completedSteps === this.totalSteps) {
            ChickenCraftUtils.showNotification('🎉 Recipe completed! Great job!', 'success');
            
            // Celebration animation
            this.celebrateCompletion();
        } else {
            ChickenCraftUtils.showNotification(`Complete all ${this.totalSteps} steps first`, 'warning');
        }
    }

    // Add to shopping list
    addToShoppingList() {
        const ingredients = Array.from(document.querySelectorAll('.ingredient-item')).map(item => item.textContent);
        
        // In a real app, this would integrate with a shopping list service
        console.log('Adding to shopping list:', ingredients);
        
        ChickenCraftUtils.showNotification('Ingredients added to shopping list!', 'success');
    }

    // Celebration animation
    celebrateCompletion() {
        // Create confetti effect
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createConfetti();
            }, i * 50);
        }
    }

    // Create confetti particle
    createConfetti() {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${['var(--primary-500)', 'var(--accent-500)', 'var(--success-500)', 'var(--warning-500)'][Math.floor(Math.random() * 4)]};
            top: -10px;
            left: ${Math.random() * 100}vw;
            z-index: 1000;
            pointer-events: none;
            border-radius: 50%;
        `;
        
        document.body.appendChild(confetti);
        
        // Animate falling
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(360deg)`, opacity: 0 }
        ], {
            duration: 3000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => {
            document.body.removeChild(confetti);
        };
    }
}

// Initialize recipe detail page functionality
document.addEventListener('DOMContentLoaded', () => {
    new RecipeDetailPage();
});