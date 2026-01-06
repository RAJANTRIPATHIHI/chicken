// Collections page specific functionality

class CollectionsPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupCollectionCards();
        this.setupThemedRows();
        this.setupComparisonPanels();
        this.setupGalleryStrip();
        this.setupHeroEffects();
    }

    // Collection cards interactions
    setupCollectionCards() {
        const collectionCards = document.querySelectorAll('.collection-card');
        
        collectionCards.forEach(card => {
            const image = card.querySelector('.card-image img');
            const overlay = card.querySelector('.card-overlay');
            const exploreButton = card.querySelector('.explore-btn');
            
            // Hover effects
            card.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.1)';
                }
                if (overlay) {
                    overlay.style.opacity = '1';
                }
                if (exploreButton) {
                    exploreButton.style.transform = 'translateY(0)';
                }
                
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                if (overlay) {
                    overlay.style.opacity = '0';
                }
                if (exploreButton) {
                    exploreButton.style.transform = 'translateY(10px)';
                }
                
                card.style.transform = 'translateY(0) scale(1)';
            });

            // Click handlers
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.explore-btn')) {
                    this.viewCollection(card);
                }
            });

            if (exploreButton) {
                exploreButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.exploreCollection(card);
                });
            }
        });
    }

    // Themed recipe rows
    setupThemedRows() {
        const recipeRows = document.querySelectorAll('.recipe-row');
        
        recipeRows.forEach(row => {
            const cards = row.querySelectorAll('.recipe-card-horizontal');
            
            cards.forEach(card => {
                const image = card.querySelector('.card-image img');
                
                // Hover effects
                card.addEventListener('mouseenter', () => {
                    if (image) {
                        image.style.transform = 'scale(1.1)';
                    }
                    card.style.transform = 'translateY(-4px)';
                    card.style.boxShadow = 'var(--shadow-xl)';
                });
                
                card.addEventListener('mouseleave', () => {
                    if (image) {
                        image.style.transform = 'scale(1)';
                    }
                    card.style.transform = 'translateY(0)';
                    card.style.boxShadow = 'var(--shadow-md)';
                });

                // Click handler
                card.addEventListener('click', () => {
                    window.location.href = 'recipe-detail.html';
                });
            });
        });

        // Row CTA buttons
        const rowCTAs = document.querySelectorAll('.row-cta .accent-button');
        rowCTAs.forEach(button => {
            button.addEventListener('click', () => {
                const rowTitle = button.closest('.themed-row').querySelector('.row-title').textContent;
                this.viewThemeCollection(rowTitle);
            });
        });
    }

    // Comparison panels functionality
    setupComparisonPanels() {
        const comparisonPanels = document.querySelectorAll('.comparison-panel');
        
        comparisonPanels.forEach(panel => {
            panel.addEventListener('mouseenter', () => {
                // Highlight this panel
                panel.style.transform = 'translateY(-4px)';
                panel.style.boxShadow = 'var(--shadow-xl)';
                panel.style.zIndex = '2';
                
                // Dim other panels
                comparisonPanels.forEach(otherPanel => {
                    if (otherPanel !== panel) {
                        otherPanel.style.opacity = '0.7';
                        otherPanel.style.transform = 'translateY(0)';
                    }
                });
            });
            
            panel.addEventListener('mouseleave', () => {
                // Reset all panels
                comparisonPanels.forEach(p => {
                    p.style.opacity = '1';
                    p.style.transform = 'translateY(0)';
                    p.style.zIndex = '1';
                    p.style.boxShadow = 'var(--shadow-md)';
                });
            });

            // Click to expand comparison
            panel.addEventListener('click', () => {
                this.expandComparison(panel);
            });
        });

        // Compare all methods button
        const compareButton = document.querySelector('.comparison-cta .primary-button');
        if (compareButton) {
            compareButton.addEventListener('click', () => {
                this.showFullComparison();
            });
        }
    }

    // Gallery strip functionality
    setupGalleryStrip() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(item => {
            const image = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay');
            
            item.addEventListener('mouseenter', () => {
                if (image) {
                    image.style.transform = 'scale(1.1)';
                }
                if (overlay) {
                    overlay.style.transform = 'translateY(0)';
                }
                item.style.transform = 'translateY(-8px)';
            });
            
            item.addEventListener('mouseleave', () => {
                if (image) {
                    image.style.transform = 'scale(1)';
                }
                if (overlay) {
                    overlay.style.transform = 'translateY(100%)';
                }
                item.style.transform = 'translateY(0)';
            });

            // Click to view full image
            item.addEventListener('click', () => {
                this.viewGalleryImage(item);
            });
        });

        // Gallery CTA
        const galleryButton = document.querySelector('.gallery-overlay-cta .overlay-button');
        if (galleryButton) {
            galleryButton.addEventListener('click', () => {
                this.exploreFullGallery();
            });
        }

        // Setup horizontal scroll with mouse wheel
        const galleryStrip = document.querySelector('.gallery-strip');
        if (galleryStrip) {
            galleryStrip.addEventListener('wheel', (e) => {
                if (e.deltaY !== 0) {
                    e.preventDefault();
                    galleryStrip.scrollLeft += e.deltaY;
                }
            });
        }
    }

    // Hero effects
    setupHeroEffects() {
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground) {
            // Parallax effect
            const parallaxHandler = ChickenCraftUtils.throttle(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.2;
                heroBackground.style.transform = `translateY(${rate}px)`;
            }, 16);

            window.addEventListener('scroll', parallaxHandler);
        }
    }

    // View collection
    viewCollection(card) {
        const title = card.querySelector('h3').textContent;
        ChickenCraftUtils.showNotification(`Opening ${title} collection...`, 'info');
        
        // Add loading animation to card
        card.style.opacity = '0.8';
        card.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            // In a real app, this would navigate to the specific collection
            window.location.href = 'recipes.html';
        }, 800);
    }

    // Explore collection
    exploreCollection(card) {
        const title = card.querySelector('h3').textContent;
        const stats = card.querySelector('.card-stats').textContent;
        
        // Create exploration modal
        this.showCollectionModal(title, stats);
    }

    // Show collection modal
    showCollectionModal(title, stats) {
        const modal = document.createElement('div');
        modal.className = 'collection-modal';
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
        
        modal.innerHTML = `
            <div style="background: white; padding: 3rem; border-radius: 1rem; max-width: 500px; width: 90%; text-align: center;">
                <h2 style="color: var(--neutral-800); margin-bottom: 1rem;">${title}</h2>
                <p style="color: var(--neutral-600); margin-bottom: 1rem;">${stats}</p>
                <p style="color: var(--neutral-600); margin-bottom: 2rem;">This collection features carefully curated recipes that showcase the best of this cooking style.</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button id="view-recipes" style="padding: 0.75rem 2rem; background: var(--primary-500); color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">View Recipes</button>
                    <button id="close-modal" style="padding: 0.75rem 2rem; background: var(--neutral-200); color: var(--neutral-700); border: none; border-radius: 0.5rem; cursor: pointer;">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Event listeners
        modal.querySelector('#view-recipes').addEventListener('click', () => {
            window.location.href = 'recipes.html';
        });
        
        modal.querySelector('#close-modal').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // View theme collection
    viewThemeCollection(theme) {
        ChickenCraftUtils.showNotification(`Exploring ${theme} recipes...`, 'info');
        
        // Animate the themed row
        const themedRows = document.querySelectorAll('.themed-row');
        themedRows.forEach(row => {
            const rowTitle = row.querySelector('.row-title').textContent;
            if (rowTitle === theme) {
                const cards = row.querySelectorAll('.recipe-card-horizontal');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                        }, 200);
                    }, index * 100);
                });
            }
        });
        
        setTimeout(() => {
            window.location.href = 'recipes.html';
        }, 1000);
    }

    // Expand comparison
    expandComparison(panel) {
        const isExpanded = panel.classList.contains('expanded');
        
        // Close all expanded panels
        document.querySelectorAll('.comparison-panel.expanded').forEach(p => {
            p.classList.remove('expanded');
            p.style.transform = 'translateY(0)';
            p.style.zIndex = '1';
        });
        
        if (!isExpanded) {
            panel.classList.add('expanded');
            panel.style.transform = 'translateY(-8px) scale(1.05)';
            panel.style.zIndex = '10';
            
            // Add expanded content
            const existingExpanded = panel.querySelector('.expanded-details');
            if (!existingExpanded) {
                const expandedDetails = document.createElement('div');
                expandedDetails.className = 'expanded-details';
                expandedDetails.style.cssText = `
                    margin-top: 1rem;
                    padding-top: 1rem;
                    border-top: 1px solid var(--neutral-200);
                    font-size: 0.9rem;
                    color: var(--neutral-600);
                `;
                expandedDetails.innerHTML = `
                    <p><strong>Best for:</strong> ${panel.querySelector('h3').textContent === 'Grilling' ? 'Summer cooking, outdoor gatherings, quick meals' : 'Family dinners, meal prep, comfort food'}</p>
                    <p><strong>Equipment needed:</strong> ${panel.querySelector('h3').textContent === 'Grilling' ? 'Grill, tongs, meat thermometer' : 'Oven, roasting pan, basting brush'}</p>
                `;
                panel.appendChild(expandedDetails);
            }
        }
    }

    // Show full comparison
    showFullComparison() {
        const modal = document.createElement('div');
        modal.className = 'comparison-modal';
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
            padding: 2rem;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 800px; width: 100%; max-height: 80vh; overflow-y: auto;">
                <h2 style="text-align: center; margin-bottom: 2rem; color: var(--neutral-800);">Complete Cooking Method Comparison</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                    <div style="padding: 1.5rem; border: 2px solid var(--primary-200); border-radius: 0.5rem;">
                        <h3 style="color: var(--primary-600); margin-bottom: 1rem;">🔥 Grilling</h3>
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;">✓ Quick cooking (15-30 mins)</li>
                            <li style="margin-bottom: 0.5rem;">✓ Smoky flavor</li>
                            <li style="margin-bottom: 0.5rem;">✓ Crispy exterior</li>
                            <li style="margin-bottom: 0.5rem;">✓ Great for summer</li>
                            <li style="margin-bottom: 0.5rem;">✗ Weather dependent</li>
                        </ul>
                    </div>
                    <div style="padding: 1.5rem; border: 2px solid var(--secondary-200); border-radius: 0.5rem;">
                        <h3 style="color: var(--secondary-600); margin-bottom: 1rem;">🏠 Roasting</h3>
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;">✓ Even cooking</li>
                            <li style="margin-bottom: 0.5rem;">✓ Hands-off method</li>
                            <li style="margin-bottom: 0.5rem;">✓ Perfect for whole birds</li>
                            <li style="margin-bottom: 0.5rem;">✓ Indoor convenience</li>
                            <li style="margin-bottom: 0.5rem;">✗ Longer cooking time</li>
                        </ul>
                    </div>
                    <div style="padding: 1.5rem; border: 2px solid var(--accent-200); border-radius: 0.5rem;">
                        <h3 style="color: var(--accent-600); margin-bottom: 1rem;">🍳 Pan-Searing</h3>
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;">✓ Quick and easy</li>
                            <li style="margin-bottom: 0.5rem;">✓ Great browning</li>
                            <li style="margin-bottom: 0.5rem;">✓ Easy sauce making</li>
                            <li style="margin-bottom: 0.5rem;">✓ Precise control</li>
                            <li style="margin-bottom: 0.5rem;">✗ Requires attention</li>
                        </ul>
                    </div>
                    <div style="padding: 1.5rem; border: 2px solid var(--success-200); border-radius: 0.5rem;">
                        <h3 style="color: var(--success-600); margin-bottom: 1rem;">🥘 Braising</h3>
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;">✓ Tender results</li>
                            <li style="margin-bottom: 0.5rem;">✓ Rich flavors</li>
                            <li style="margin-bottom: 0.5rem;">✓ One-pot cooking</li>
                            <li style="margin-bottom: 0.5rem;">✓ Forgiving method</li>
                            <li style="margin-bottom: 0.5rem;">✗ Longer cooking time</li>
                        </ul>
                    </div>
                </div>
                <div style="text-align: center;">
                    <button id="close-comparison" style="padding: 0.75rem 2rem; background: var(--primary-500); color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Close button
        modal.querySelector('#close-comparison').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // View gallery image
    viewGalleryImage(item) {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-overlay span').textContent;
        
        // Create image viewer modal
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        modal.innerHTML = `
            <div style="max-width: 90vw; max-height: 90vh; text-align: center;">
                <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; max-height: 80vh; object-fit: contain; border-radius: 0.5rem;">
                <p style="color: white; margin-top: 1rem; font-size: 1.2rem;">${caption}</p>
                <button id="close-image" style="position: absolute; top: 2rem; right: 2rem; background: rgba(255,255,255,0.2); color: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 1.2rem;">✕</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Close handlers
        modal.querySelector('#close-image').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // Explore full gallery
    exploreFullGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        // Animate all gallery items
        galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'translateY(-12px) scale(1.05)';
                setTimeout(() => {
                    item.style.transform = 'translateY(0) scale(1)';
                }, 300);
            }, index * 100);
        });
        
        ChickenCraftUtils.showNotification('Explore our complete recipe gallery!', 'info');
    }

    // Close modal utility
    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    }
}

// Initialize collections page functionality
document.addEventListener('DOMContentLoaded', () => {
    new CollectionsPage();
});