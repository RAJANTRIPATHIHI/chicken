// Recipes page specific functionality

class RecipesPage {
    constructor() {
        this.currentFilters = {
            time: '',
            difficulty: '',
            style: ''
        };
        this.init();
    }

    init() {
        this.setupFilterControls();
        this.setupRecipeGrid();
        this.setupQuickSelection();
        this.setupLoadMore();
        this.setupHeaderCompression();
    }

    // Filter controls functionality
    setupFilterControls() {
        const filterToggle = document.querySelector('.filter-toggle');
        const filterControls = document.querySelector('.filter-controls');
        const filterSelects = document.querySelectorAll('.filter-select');
        const applyButton = document.querySelector('.rail-cta .mini-button');

        // Mobile filter toggle
        if (filterToggle && filterControls) {
            filterToggle.addEventListener('click', () => {
                filterControls.classList.toggle('active');
                filterToggle.textContent = filterControls.classList.contains('active') ? '✕' : '☰';
            });
        }

        // Filter select changes
        filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
                const filterType = e.target.closest('.filter-group').querySelector('label').textContent.toLowerCase().replace(' ', '');
                this.currentFilters[filterType] = e.target.value;
                
                // Add visual feedback
                if (e.target.value) {
                    e.target.style.borderColor = 'var(--primary-500)';
                    e.target.style.background = 'var(--primary-50)';
                } else {
                    e.target.style.borderColor = 'var(--neutral-300)';
                    e.target.style.background = 'white';
                }
            });

            // Hover effects
            select.addEventListener('mouseenter', () => {
                if (!select.value) {
                    select.style.borderColor = 'var(--primary-300)';
                }
            });

            select.addEventListener('mouseleave', () => {
                if (!select.value) {
                    select.style.borderColor = 'var(--neutral-300)';
                }
            });
        });

        // Apply filters button
        if (applyButton) {
            applyButton.addEventListener('click', () => {
                this.applyFilters();
                ChickenCraftUtils.showNotification('Filters applied!', 'success');
            });
        }
    }

    // Recipe grid interactions
    setupRecipeGrid() {
        const recipeCards = document.querySelectorAll('.recipe-card-large');
        
        recipeCards.forEach(card => {
            const image = card.querySelector('.card-image img');
            const overlay = card.querySelector('.card-overlay');
            const viewButton = card.querySelector('.view-recipe');
            
            // Hover effects
            card.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.1)';
                }
                if (overlay) {
                    overlay.style.opacity = '1';
                }
                if (viewButton) {
                    viewButton.style.transform = 'translateY(0)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                if (overlay) {
                    overlay.style.opacity = '0';
                }
                if (viewButton) {
                    viewButton.style.transform = 'translateY(10px)';
                }
            });

            // Click handlers
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.view-recipe')) {
                    window.location.href = 'recipe-detail.html';
                }
            });

            if (viewButton) {
                viewButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.viewRecipe(card);
                });
            }
        });

        // Staggered animation on scroll
        this.setupStaggeredAnimation('.recipe-card-large', 100);
    }

    // Quick selection strip
    setupQuickSelection() {
        const quickCards = document.querySelectorAll('.quick-card');
        
        quickCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active state from all cards
                quickCards.forEach(c => c.classList.remove('active'));
                
                // Add active state to clicked card
                card.classList.add('active');
                
                // Apply quick filter
                const filterType = card.querySelector('span:last-child').textContent.toLowerCase();
                this.applyQuickFilter(filterType);
                
                // Visual feedback
                card.style.background = 'var(--primary-100)';
                card.style.borderColor = 'var(--primary-400)';
                card.style.transform = 'translateY(-2px)';
                
                setTimeout(() => {
                    if (!card.classList.contains('active')) {
                        card.style.background = 'var(--neutral-50)';
                        card.style.borderColor = 'var(--neutral-200)';
                        card.style.transform = 'translateY(0)';
                    }
                }, 2000);
            });

            // Hover effects
            card.addEventListener('mouseenter', () => {
                if (!card.classList.contains('active')) {
                    card.style.background = 'var(--primary-50)';
                    card.style.borderColor = 'var(--primary-300)';
                }
            });

            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('active')) {
                    card.style.background = 'var(--neutral-50)';
                    card.style.borderColor = 'var(--neutral-200)';
                }
            });
        });
    }

    // Load more functionality
    setupLoadMore() {
        const loadMoreButton = document.querySelector('.grid-cta .secondary-button');
        
        if (loadMoreButton) {
            loadMoreButton.addEventListener('click', () => {
                this.loadMoreRecipes();
            });
        }
    }

    // Header compression on scroll
    setupHeaderCompression() {
        const header = document.querySelector('.listing-header');
        
        if (!header) return;

        const scrollHandler = ChickenCraftUtils.throttle(() => {
            const scrolled = window.pageYOffset;
            const headerHeight = header.offsetHeight;
            const compressionRatio = Math.min(scrolled / headerHeight, 0.5);
            
            header.style.transform = `scaleY(${1 - compressionRatio * 0.3})`;
            header.style.opacity = `${1 - compressionRatio * 0.5}`;
        }, 16);

        window.addEventListener('scroll', scrollHandler);
    }

    // Apply filters
    applyFilters() {
        const recipeCards = document.querySelectorAll('.recipe-card-large');
        
        recipeCards.forEach(card => {
            let shouldShow = true;
            
            // Check time filter
            if (this.currentFilters.cookingtime) {
                const timeElement = card.querySelector('.time');
                if (timeElement) {
                    const timeText = timeElement.textContent;
                    shouldShow = shouldShow && this.matchesTimeFilter(timeText, this.currentFilters.cookingtime);
                }
            }
            
            // Check difficulty filter
            if (this.currentFilters.difficulty) {
                const difficultyElement = card.querySelector('.difficulty');
                if (difficultyElement) {
                    const difficultyText = difficultyElement.textContent.toLowerCase();
                    shouldShow = shouldShow && difficultyText.includes(this.currentFilters.difficulty);
                }
            }
            
            // Apply filter result
            if (shouldShow) {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(-20px)';
                
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // Apply quick filter
    applyQuickFilter(filterType) {
        const recipeCards = document.querySelectorAll('.recipe-card-large');
        
        recipeCards.forEach((card, index) => {
            // Simple filter logic - in a real app this would be more sophisticated
            const shouldShow = Math.random() > 0.3; // Simulate filtering
            
            if (shouldShow) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            } else {
                card.style.opacity = '0.3';
                card.style.transform = 'translateY(10px)';
            }
        });
        
        ChickenCraftUtils.showNotification(`Showing ${filterType} recipes`, 'info');
    }

    // Load more recipes
    loadMoreRecipes() {
        const grid = document.querySelector('.recipe-grid');
        const loadButton = document.querySelector('.grid-cta .secondary-button');
        
        if (!grid || !loadButton) return;

        // Show loading state
        ChickenCraftUtils.setButtonLoading(loadButton, true);
        
        // Simulate loading delay
        setTimeout(() => {
            // In a real app, this would fetch more recipes from an API
            const newRecipes = this.createNewRecipeCards(3);
            
            newRecipes.forEach((card, index) => {
                grid.appendChild(card);
                
                // Animate in
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            // Reset button
            ChickenCraftUtils.setButtonLoading(loadButton, false);
            loadButton.innerHTML = 'Load More Recipes';
            
            ChickenCraftUtils.showNotification('More recipes loaded!', 'success');
        }, 1500);
    }

    // Create new recipe cards (simulation)
    createNewRecipeCards(count) {
        const cards = [];
        const sampleRecipes = [
            {
                title: 'Honey Glazed Chicken',
                description: 'Sweet and savory chicken with a beautiful glaze',
                time: '35 mins',
                difficulty: 'Medium',
                rating: '★★★★☆',
                image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500'
            },
            {
                title: 'Crispy Fried Chicken',
                description: 'Golden, crispy chicken with perfect seasoning',
                time: '40 mins',
                difficulty: 'Medium',
                rating: '★★★★★',
                image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500'
            },
            {
                title: 'Lemon Herb Chicken',
                description: 'Fresh, zesty chicken with garden herbs',
                time: '30 mins',
                difficulty: 'Easy',
                rating: '★★★★☆',
                image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=500'
            }
        ];
        
        for (let i = 0; i < count; i++) {
            const recipe = sampleRecipes[i % sampleRecipes.length];
            const card = this.createRecipeCard(recipe);
            cards.push(card);
        }
        
        return cards;
    }

    // Create a recipe card element
    createRecipeCard(recipe) {
        const card = document.createElement('div');
        card.className = 'recipe-card-large';
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.8s ease';
        
        card.innerHTML = `
            <div class="card-image">
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="card-overlay">
                    <button class="view-recipe">View Recipe</button>
                </div>
            </div>
            <div class="card-content">
                <h3>${recipe.title}</h3>
                <p>${recipe.description}</p>
                <div class="card-meta">
                    <span class="time">${recipe.time}</span>
                    <span class="difficulty">${recipe.difficulty}</span>
                    <span class="rating">${recipe.rating}</span>
                </div>
            </div>
        `;
        
        // Add event listeners to new card
        this.addCardEventListeners(card);
        
        return card;
    }

    // Add event listeners to a card
    addCardEventListeners(card) {
        const image = card.querySelector('.card-image img');
        const overlay = card.querySelector('.card-overlay');
        const viewButton = card.querySelector('.view-recipe');
        
        card.addEventListener('mouseenter', () => {
            if (image) image.style.transform = 'scale(1.1)';
            if (overlay) overlay.style.opacity = '1';
            if (viewButton) viewButton.style.transform = 'translateY(0)';
        });
        
        card.addEventListener('mouseleave', () => {
            if (image) image.style.transform = 'scale(1)';
            if (overlay) overlay.style.opacity = '0';
            if (viewButton) viewButton.style.transform = 'translateY(10px)';
        });

        card.addEventListener('click', () => {
            window.location.href = 'recipe-detail.html';
        });
    }

    // View recipe action
    viewRecipe(card) {
        const title = card.querySelector('h3').textContent;
        ChickenCraftUtils.showNotification(`Opening ${title}...`, 'info');
        
        setTimeout(() => {
            window.location.href = 'recipe-detail.html';
        }, 500);
    }

    // Helper method for time filter matching
    matchesTimeFilter(timeText, filter) {
        const minutes = parseInt(timeText);
        
        switch (filter) {
            case 'quick':
                return minutes < 30;
            case 'medium':
                return minutes >= 30 && minutes <= 60;
            case 'long':
                return minutes > 60;
            default:
                return true;
        }
    }

    // Setup staggered animation
    setupStaggeredAnimation(selector, delay) {
        const elements = document.querySelectorAll(selector);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(elements).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * delay}ms`;
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));
    }
}

// Initialize recipes page functionality
document.addEventListener('DOMContentLoaded', () => {
    new RecipesPage();
});