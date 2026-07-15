/* ==========================================================================
   Bella Vista Restaurant - Reservation Controller
   Author: Expert UI/UX Designer & Full-Stack Developer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const bookingSuccess = document.getElementById('booking-success');
    const btnBookAnother = document.getElementById('btn-book-another');
    const bookDateInput = document.getElementById('book-date');
    
    // Set minimum date picker to current date dynamically
    if (bookDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        
        const minDateStr = `${yyyy}-${mm}-${dd}`;
        bookDateInput.setAttribute('min', minDateStr);
    }
    
    if (bookingForm && bookingSuccess) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Fetch form element fields
            const nameEl = document.getElementById('book-name');
            const emailEl = document.getElementById('book-email');
            const phoneEl = document.getElementById('book-phone');
            const guestsEl = document.getElementById('book-guests');
            const dateEl = document.getElementById('book-date');
            const timeEl = document.getElementById('book-time');
            const requestsEl = document.getElementById('book-requests');
            
            let isFormValid = true;
            
            // 1. Name Validation
            if (!nameEl.value.trim() || nameEl.value.trim().length < 3) {
                setError(nameEl, true);
                isFormValid = false;
            } else {
                setError(nameEl, false);
            }
            
            // 2. Email Validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailEl.value.trim() || !emailRegex.test(emailEl.value.trim())) {
                setError(emailEl, true);
                isFormValid = false;
            } else {
                setError(emailEl, false);
            }
            
            // 3. Phone Validation
            const phoneStr = phoneEl.value.trim().replace(/\D/g, ''); // strip non-digits
            if (!phoneEl.value.trim() || phoneStr.length < 7) {
                setError(phoneEl, true);
                isFormValid = false;
            } else {
                setError(phoneEl, false);
            }
            
            // 4. Guests Validation
            if (!guestsEl.value) {
                setError(guestsEl, true);
                isFormValid = false;
            } else {
                setError(guestsEl, false);
            }
            
            // 5. Date Validation
            if (!dateEl.value) {
                setError(dateEl, true);
                isFormValid = false;
            } else {
                // Ensure date is today or in future
                const selectedDateObj = new Date(dateEl.value + 'T00:00:00');
                const todayDateObj = new Date();
                todayDateObj.setHours(0, 0, 0, 0);
                
                if (selectedDateObj < todayDateObj) {
                    setError(dateEl, true);
                    isFormValid = false;
                } else {
                    setError(dateEl, false);
                }
            }
            
            // 6. Time Validation
            if (!timeEl.value) {
                setError(timeEl, true);
                isFormValid = false;
            } else {
                setError(timeEl, false);
            }
            
            // If all validation criteria are passed, submit and simulate booking response
            if (isFormValid) {
                // Generate a random confirmation number: BV-XXXX
                const confCodeVal = 'BV-' + Math.floor(1000 + Math.random() * 9000);
                
                // Format guest display label
                let guestLabel = guestsEl.value;
                if (guestLabel === 'large') {
                    guestLabel = 'Large Group / Event';
                } else {
                    guestLabel = guestLabel + (guestLabel === '1' ? ' Guest' : ' Guests');
                }
                
                // Format time label (e.g. 19:30 -> 7:30 PM)
                const rawTime = timeEl.value;
                const timeSplit = rawTime.split(':');
                let hours = parseInt(timeSplit[0]);
                const minutes = timeSplit[1];
                const ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12;
                hours = hours ? hours : 12; // hour 0 should be 12
                const formattedTime = `${hours}:${minutes} ${ampm}`;
                
                // Populate details on success card
                document.getElementById('conf-name').textContent = nameEl.value.trim();
                document.getElementById('conf-code').textContent = confCodeVal;
                document.getElementById('conf-date').textContent = dateEl.value;
                document.getElementById('conf-time').textContent = formattedTime;
                document.getElementById('conf-guests').textContent = guestLabel;
                
                const specialRequests = requestsEl.value.trim();
                document.getElementById('conf-notes').textContent = specialRequests ? specialRequests : 'None';
                
                // Transition displays
                bookingForm.style.opacity = '0';
                setTimeout(() => {
                    bookingForm.style.display = 'none';
                    
                    bookingSuccess.style.display = 'block';
                    setTimeout(() => {
                        bookingSuccess.style.opacity = '1';
                        // Scroll to container top smoothly
                        document.querySelector('.reservation-container').scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                }, 300);
            }
        });
    }
    
    // Reset confirmation layout and go back to empty booking form
    if (btnBookAnother && bookingForm && bookingSuccess) {
        btnBookAnother.addEventListener('click', () => {
            bookingForm.reset();
            
            // Clean up any remaining invalid styles
            const formGroups = bookingForm.querySelectorAll('.form-group');
            formGroups.forEach(group => group.classList.remove('invalid'));
            
            bookingSuccess.style.opacity = '0';
            setTimeout(() => {
                bookingSuccess.style.display = 'none';
                
                bookingForm.style.display = 'grid';
                setTimeout(() => {
                    bookingForm.style.opacity = '1';
                    document.querySelector('.reservation-container').scrollIntoView({ behavior: 'smooth' });
                }, 50);
            }, 300);
        });
    }
    
    // Toggle validation status style hook helpers
    function setError(element, isError) {
        const parent = element.parentElement;
        if (parent) {
            if (isError) {
                parent.classList.add('invalid');
            } else {
                parent.classList.remove('invalid');
            }
        }
    }
});
