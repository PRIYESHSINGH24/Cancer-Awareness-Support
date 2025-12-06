// Fetch and display a random quote from a public API
async function fetchQuote() {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const quoteContainer = document.querySelector('.quote-container');
    
    // Add loading animation
    quoteContainer.classList.add('loading');
    quoteText.textContent = 'Loading inspiring quote...';
    
    try {
        const response = await fetch('https://api.quotable.io/random');
        if (!response.ok) throw new Error('Failed to fetch');
        
        const data = await response.json();
        
        // Remove loading animation
        quoteContainer.classList.remove('loading');
        
        // Fade out current text
        quoteText.style.opacity = '0';
        
        // Update after fade
        setTimeout(() => {
            quoteText.textContent = `"${data.content}"`;
            quoteAuthor.textContent = `— ${data.author}`;
            quoteText.style.opacity = '1';
        }, 200);
        
    } catch (error) {
        console.error('Error fetching quote:', error);
        quoteContainer.classList.remove('loading');
        
        // Show fallback quote
        const fallbackQuotes = [
            { content: 'Healing is a matter of time, but it is sometimes also a matter of timing.', author: 'Hippocrates' },
            { content: 'The greatest glory in living lies not in never falling, but in rising every time we fall.', author: 'Nelson Mandela' },
            { content: 'Hope is being able to see that there is light despite all of the darkness.', author: 'Desmond Tutu' },
            { content: 'You are braver than you believe, stronger than you seem, and smarter than you think.', author: 'A.A. Milne' },
            { content: 'Life is what happens when you are busy making other plans.', author: 'John Lennon' }
        ];
        
        const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        quoteText.textContent = `"${randomQuote.content}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
    }
    
    // Add transition for smooth opacity change
    quoteText.style.transition = 'opacity 0.3s ease-in-out';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Fetch initial quote
    fetchQuote();

    // Attach event listeners
    setupQuoteButton();
    setupFormSubmission();
    setupScrollAnimations();
    setupMobileNavigation();
});

// Setup quote button functionality
function setupQuoteButton() {
    const newQuoteBtn = document.getElementById('new-quote-btn');
    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', function() {
            this.disabled = true;
            fetchQuote();
            setTimeout(() => {
                this.disabled = false;
            }, 500);
        });
    }
}

// Handle contact form submission
function handleFormSubmit() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
        showFormStatus('Please fill in all required fields.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
    }

    // Additional validation for message length
    if (message.length < 10) {
        showFormStatus('Please enter a message with at least 10 characters.', 'error');
        return;
    }

    // Simulate form submission
    const formData = { name, email, subject, message, timestamp: new Date().toISOString() };
    console.log('Form submitted successfully:', formData);
    
    // Store in localStorage for demonstration
    try {
        let submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];
        submissions.push(formData);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
    } catch (e) {
        console.warn('Could not save to localStorage:', e);
    }

    // Show success message
    showFormStatus('✓ Thank you for reaching out! We will get back to you soon.', 'success');

    // Reset form
    form.reset();

    // Hide success message after 5 seconds
    setTimeout(function() {
        formStatus.style.display = 'none';
    }, 5000);
}

// Show form status message with animation
function showFormStatus(message, type) {
    const formStatus = document.getElementById('form-status');
    formStatus.textContent = message;
    formStatus.classList.remove('success', 'error');
    formStatus.classList.add(type);
    formStatus.style.display = 'block';
    formStatus.style.animation = 'slideDown 0.4s ease-out';
}

// Setup form submission
function setupFormSubmission() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit();
        });
    }
}

// Setup scroll animations (Intersection Observer)
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and elements
    document.querySelectorAll('.about, .quotes-section, .contact-section, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

// Setup mobile navigation toggle
function setupMobileNavigation() {
    // Create menu toggle button for mobile
    const navbar = document.querySelector('.navbar');
    const navContainer = navbar.querySelector('.container');
    
    // Check if toggle button already exists
    let menuToggle = document.querySelector('.menu-toggle');
    if (!menuToggle && window.innerWidth <= 768) {
        menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.textContent = '☰';
        menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
        navContainer.appendChild(menuToggle);
    }

    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            this.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                menuToggle.textContent = '☰';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar')) {
                navLinks.classList.remove('active');
                if (menuToggle) menuToggle.textContent = '☰';
            }
        });
    }
}

// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Don't prevent default for menu toggle
            if (this.classList.contains('menu-toggle')) return;
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Handle window resize for responsive navigation
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        const navLinks = document.querySelector('.nav-links');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (window.innerWidth > 768) {
            if (navLinks) navLinks.classList.remove('active');
            if (menuToggle) menuToggle.style.display = 'none';
        }
    }, 250);
});

// Prevent form submission on Enter in subject field
document.addEventListener('DOMContentLoaded', function() {
    const subjectField = document.getElementById('subject');
    if (subjectField) {
        subjectField.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('message').focus();
            }
        });
    }
});

// Add smooth scroll behavior
if ('scrollBehavior' in document.documentElement.style === false) {
    // Fallback for browsers that don't support smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'auto' });
            }
        });
    });
}
