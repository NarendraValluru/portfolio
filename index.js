// Scroll reveal animation
(function(){
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries){
            entries.forEach(function(entry){
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

        var revealEls = document.querySelectorAll('.reveal');
        revealEls.forEach(function(el){ observer.observe(el); });
    } else {
        var els = document.querySelectorAll('.reveal');
        els.forEach(function(el){ el.classList.add('in-view'); });
    }
})();

// Typing animation
(function(){
    var el = document.getElementById('typing-all');
    var emojiEl = document.getElementById('typing-emoji');
    if(!el) return;

    var phrases = ['Narendra', 'Java Developer', 'UI/UX Developer'];
    var typeSpeed = 100;
    var deleteSpeed = 50;
    var holdMs = 1200;

    function type(text, done){
        el.textContent = '';
        var i = 0;
        var timer = setInterval(function(){
            el.textContent = text.slice(0, i++);
            if(i > text.length){ clearInterval(timer); if(done) done(); }
        }, typeSpeed);
    }
    function erase(done){
        var text = el.textContent;
        var i = text.length;
        var timer = setInterval(function(){
            el.textContent = text.slice(0, --i);
            if(i <= 0){ clearInterval(timer); if(done) done(); }
        }, deleteSpeed);
    }
    (function loop(idx){
        var phrase = phrases[idx % phrases.length];
        type(phrase, function(){
            if(emojiEl){ emojiEl.style.display = (phrase === 'Narendra') ? 'inline' : 'none'; }
            setTimeout(function(){
                erase(function(){ loop(idx + 1); });
            }, holdMs);
        });
    })(0);
})();

// Contact form functionality
(function(){
    const contactForm = document.querySelector('.contact-form form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Try to submit to Formspree first
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('subject', subject);
        formData.append('message', message);
        
        // First, try to submit via fetch
        fetch('https://formspree.io/f/xwpnkrdk', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Success - reset form and show message
                contactForm.reset();
                showMessage('Thank you! Your message has been sent successfully.', 'success');
            } else {
                // If Formspree fails, try alternative method
                console.log('Formspree failed, trying alternative method...');
                submitViaAlternativeMethod();
            }
        })
        .catch(error => {
            console.log('Fetch error:', error);
            // If fetch fails, try alternative method
            submitViaAlternativeMethod();
        })
        .finally(() => {
            // Always reset button state after fetch attempt
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
        
        function submitViaAlternativeMethod() {
            // Alternative: Use mailto link as fallback
            const mailtoLink = `mailto:narendravalluru03@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`)}`;
            
            // Open mailto link
            window.open(mailtoLink, '_blank');
            
            // Reset form and show success message
            contactForm.reset();
            showMessage('Form opened in your email client. Please send the email manually.', 'success');
        }
    });
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showMessage(text, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${text}</span>
        `;
        
        // Insert message after form
        contactForm.appendChild(messageDiv);
        
        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
})();