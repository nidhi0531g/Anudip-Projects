/* ==========================================================================
   Bella Vista Restaurant - Gallery Controller
   Author: Expert UI/UX Designer & Full-Stack Developer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    if (galleryItems.length > 0 && lightbox && lightboxImg) {
        let currentIndex = 0;
        const totalItems = galleryItems.length;
        
        // Open Lightbox when gallery item clicked
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentIndex = parseInt(item.getAttribute('data-index')) || index;
                showImage(item);
                openLightbox();
            });
        });
        
        // Show Image detailed metadata inside lightbox
        function showImage(itemElement) {
            const src = itemElement.getAttribute('data-src');
            const caption = itemElement.getAttribute('data-caption');
            const category = itemElement.getAttribute('data-category');
            
            // Set source with transition loading spinner support
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.setAttribute('src', src);
                lightboxImg.setAttribute('alt', caption);
                lightboxCaption.textContent = caption;
                lightboxCategory.textContent = category;
                lightboxImg.style.opacity = '1';
            }, 200);
        }
        
        function openLightbox() {
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // stop page scrolling
        }
        
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto'; // restore page scrolling
            setTimeout(() => {
                lightboxImg.setAttribute('src', '');
            }, 300);
        }
        
        function navigateNext() {
            currentIndex = (currentIndex + 1) % totalItems;
            const nextItem = document.querySelector(`.gallery-item[data-index="${currentIndex}"]`);
            if (nextItem) {
                showImage(nextItem);
            }
        }
        
        function navigatePrev() {
            currentIndex = (currentIndex - 1 + totalItems) % totalItems;
            const prevItem = document.querySelector(`.gallery-item[data-index="${currentIndex}"]`);
            if (prevItem) {
                showImage(prevItem);
            }
        }
        
        // Close on Button Click
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        
        // Navigation Button Clicks
        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                navigateNext();
            });
        }
        
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                navigatePrev();
            });
        }
        
        // Close when clicking outside of the content (on the backdrop overlay)
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Keyboard Shortcuts (Arrow Left, Arrow Right, Escape)
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowRight') {
                    navigateNext();
                } else if (e.key === 'ArrowLeft') {
                    navigatePrev();
                }
            }
        });
    }
});
