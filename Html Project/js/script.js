/* ==========================================================================
   Bella Vista Restaurant - Global JS Controller
   Author: Expert UI/UX Designer & Full-Stack Developer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Preloader Fade Out ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 600); // Smooth preloader transition window
        });
        
        // Backup fadeout if load event already fired or delayed
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 2000);
    }

    // --- 2. Sticky Navbar and Scroll To Top Display ---
    const header = document.getElementById('header');
    const scrollToTop = document.getElementById('scroll-to-top');
    
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        // Header Sticky Toggling
        if (header) {
            if (scrollPos > 50) {
                header.classList.add('sticky');
            } else {
                // Do not remove sticky if on non-home pages that are permanently sticky
                const isStickyPage = document.body.classList.contains('sticky-nav-page');
                if (!isStickyPage && !header.classList.contains('always-sticky')) {
                    // Check if it's menu, about, reservation, gallery, contact
                    const currentPath = window.location.pathname;
                    const isHome = currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '';
                    if (isHome) {
                        header.classList.remove('sticky');
                    }
                }
            }
        }
        
        // Scroll To Top Visibility
        if (scrollToTop) {
            if (scrollPos > 500) {
                scrollToTop.classList.add('active');
            } else {
                scrollToTop.classList.remove('active');
            }
        }
    });

    // --- 3. Responsive Drawer Mobile Menu Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Toggle body scrolling to prevent scrolling when drawer menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });
        
        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // --- 4. Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Stop observing once revealed
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null,
            threshold: 0.15, // trigger when 15% of the element is visible
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('reveal-active');
        });
    }

    // --- 5. Active Nav Highlight on Scroll (For Home Page Sections) ---
    const sections = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window && sections.length > 0) {
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `index.html#${id}` || (id === 'hero' && link.getAttribute('href') === 'index.html')) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '-50px 0px -50px 0px'
        });
        
        sections.forEach(sec => scrollObserver.observe(sec));
    }

    // --- 6. FAQ Accordion Expanding ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const faqHeader = item.querySelector('.faq-header');
        const faqBody = item.querySelector('.faq-body');
        
        if (faqHeader && faqBody) {
            faqHeader.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other open items in the same container
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherBody = otherItem.querySelector('.faq-body');
                        if (otherBody) otherBody.style.maxHeight = '0';
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                    faqBody.style.maxHeight = '0';
                } else {
                    item.classList.add('active');
                    faqBody.style.maxHeight = faqBody.scrollHeight + 'px';
                }
            });
        }
    });

    // --- 7. Testimonial Slider Controls ---
    const testimonialWrapper = document.getElementById('testimonial-wrapper');
    const testimonials = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    const dotsContainer = document.getElementById('testimonial-dots');
    
    if (testimonialWrapper && testimonials.length > 0) {
        let currentSlide = 0;
        const totalSlides = testimonials.length;
        let autoplayInterval;
        
        // Dynamically create dot indicators
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('testimonial-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        }
        
        const dots = document.querySelectorAll('.testimonial-dot');
        
        function updateSlider() {
            testimonialWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        }
        
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            updateSlider();
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoplay();
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoplay();
            });
        }
        
        // Autoplay logic
        function startAutoplay() {
            autoplayInterval = setInterval(nextSlide, 6000); // 6s duration
        }
        
        function resetAutoplay() {
            clearInterval(autoplayInterval);
            startAutoplay();
        }
        
        startAutoplay();
    }

    // --- 8. LocalStorage Dish Favorites System ---
    const favButtons = document.querySelectorAll('.dish-fav-btn');
    
    // Retrieve favorites list from LocalStorage
    let favoritesList = JSON.parse(localStorage.getItem('bellavista_favorites')) || [];
    
    // Highlight existing favorites on page load
    favButtons.forEach(btn => {
        const dishId = btn.getAttribute('data-dish-id');
        const icon = btn.querySelector('i');
        
        if (favoritesList.includes(dishId)) {
            btn.classList.add('active');
            if (icon) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
            }
        }
        
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const isFavorited = btn.classList.contains('active');
            const icon = btn.querySelector('i');
            
            // Add pulse animation
            btn.classList.add('heartbeat');
            btn.addEventListener('animationend', () => {
                btn.classList.remove('heartbeat');
            }, { once: true });
            
            if (isFavorited) {
                // Remove from favorites
                btn.classList.remove('active');
                if (icon) {
                    icon.classList.remove('fa-solid');
                    icon.classList.add('fa-regular');
                }
                favoritesList = favoritesList.filter(id => id !== dishId);
            } else {
                // Add to favorites
                btn.classList.add('active');
                if (icon) {
                    icon.classList.remove('fa-regular');
                    icon.classList.add('fa-solid');
                }
                if (!favoritesList.includes(dishId)) {
                    favoritesList.push(dishId);
                }
            }
            
            localStorage.setItem('bellavista_favorites', JSON.stringify(favoritesList));
        });
    });

    // --- 9. Menu Filter Transition Mechanism (menu.html) ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const dishCards = document.querySelectorAll('.menu-grid .dish-card');
    
    if (filterButtons.length > 0 && dishCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-filter');
                
                // Toggle active filter button style
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Apply card reveals with smooth fade-out and fade-in timings
                dishCards.forEach(card => {
                    const matches = category === 'all' || card.classList.contains(category);
                    
                    if (matches) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                            card.classList.add('reveal-active');
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(15px) scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // --- 10. Newsletter Form Validation & Handling ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            if (emailInput && emailInput.value.trim()) {
                alert(`Thank you for subscribing! A confirmation link has been sent to: ${emailInput.value.trim()}`);
                newsletterForm.reset();
            }
        });
    }
});
