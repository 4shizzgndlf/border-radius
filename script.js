// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');
    
    if (hero) {
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
});

// Modal Functionality
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');

// Open Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Open Signup Modal
signupBtn.addEventListener('click', () => {
    signupModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Close Login Modal
closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Close Signup Modal
closeSignup.addEventListener('click', () => {
    signupModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Switch to Signup from Login
switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('show');
    signupModal.classList.add('show');
});

// Switch to Login from Signup
switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.classList.remove('show');
    loginModal.classList.add('show');
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    if (e.target === signupModal) {
        signupModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// API Configuration
const API_BASE_URL = window.location.origin;

// Check if server is accessible
async function checkServerConnection() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/health`);
        if (response.ok) {
            console.log('✅ Server connection OK');
            return true;
        }
    } catch (error) {
        console.warn('⚠️ Server connection failed:', error);
        return false;
    }
    return false;
}

// Check server connection (will be called in main DOMContentLoaded handler)
async function initServerCheck() {
    const isConnected = await checkServerConnection();
    if (!isConnected && window.location.protocol === 'file:') {
        console.error('❌ You are opening the HTML file directly. Please access it through the server at http://localhost:3000');
        showMessage('Please access this site through http://localhost:3000 (server must be running)', 'error');
    }
}

// Helper function to show messages
function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessage = document.querySelector('.api-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `api-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;

    document.body.appendChild(messageDiv);

    // Remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// Add CSS animations for messages
const messageStyle = document.createElement('style');
messageStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(messageStyle);

// Helper function to set loading state
function setLoadingState(form, isLoading) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (isLoading) {
        submitButton.disabled = true;
        submitButton.textContent = 'Loading...';
        submitButton.style.opacity = '0.6';
    } else {
        submitButton.disabled = false;
        submitButton.textContent = submitButton.dataset.originalText || submitButton.textContent;
        submitButton.style.opacity = '1';
    }
}

// Store authentication token
function setAuthToken(token) {
    localStorage.setItem('authToken', token);
}

function getAuthToken() {
    return localStorage.getItem('authToken');
}

function removeAuthToken() {
    localStorage.removeItem('authToken');
}

// Form Submissions
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const contactForm = document.getElementById('contactForm');

// Check if forms exist
if (!signupForm) {
    console.error('Signup form not found in DOM');
}
if (!loginForm) {
    console.error('Login form not found in DOM');
}
if (!contactForm) {
    console.error('Contact form not found in DOM');
}

// Store original button text
if (loginForm) {
    const loginBtn = loginForm.querySelector('button[type="submit"]');
    if (loginBtn) loginBtn.dataset.originalText = loginBtn.textContent;
}
if (signupForm) {
    const signupBtn = signupForm.querySelector('button[type="submit"]');
    if (signupBtn) signupBtn.dataset.originalText = signupBtn.textContent;
}

// Login Form Handler
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    setLoadingState(loginForm, true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Login failed');
        }

        // Store token
        setAuthToken(data.token);
        
        // Show success message
        showMessage(`Welcome back, ${data.user.name}!`, 'success');
        
        // Update UI to show logged in state
        updateAuthUI(data.user);
        
        // Close modal after a short delay
        setTimeout(() => {
            loginModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            loginForm.reset();
        }, 1000);

    } catch (error) {
        console.error('Login error:', error);
        showMessage(error.message || 'Login failed. Please try again.', 'error');
    } finally {
        setLoadingState(loginForm, false);
    }
});

// Signup Form Handler
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form elements
    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const passwordInput = document.getElementById('signupPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    // Check if elements exist
    if (!nameInput || !emailInput || !passwordInput || !confirmPasswordInput) {
        console.error('Signup form elements not found');
        showMessage('Form error. Please refresh the page.', 'error');
        return;
    }
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Validate passwords match (client-side check)
    if (password !== confirmPassword) {
        showMessage('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    setLoadingState(signupForm, true);
    
    try {
        console.log('Sending signup request to:', `${API_BASE_URL}/api/signup`);
        
        const response = await fetch(`${API_BASE_URL}/api/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password, confirmPassword })
        });

        console.log('Response status:', response.status);
        
        let data;
        try {
            data = await response.json();
        } catch (jsonError) {
            console.error('Failed to parse response:', jsonError);
            const text = await response.text();
            console.error('Response text:', text);
            throw new Error('Server error. Please make sure the server is running.');
        }

        if (!response.ok) {
            throw new Error(data.error || `Signup failed (${response.status})`);
        }

        // Store token
        if (data.token) {
            setAuthToken(data.token);
        }
        
        // Show success message
        showMessage(`Welcome, ${data.user.name}! Your account has been created.`, 'success');
        
        // Update UI to show logged in state
        if (data.user) {
            updateAuthUI(data.user);
        }
        
        // Close modal after a short delay
        setTimeout(() => {
            signupModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            signupForm.reset();
        }, 1000);

    } catch (error) {
        console.error('Signup error:', error);
        
        // Check if it's a network error
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            showMessage('Cannot connect to server. Please make sure the server is running on port 3000.', 'error');
        } else {
            showMessage(error.message || 'Signup failed. Please try again.', 'error');
        }
    } finally {
        setLoadingState(signupForm, false);
    }
});

// Contact Form Handler
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to send message');
        }

        showMessage(data.message || 'Thank you for your message! We\'ll get back to you soon.', 'success');
        contactForm.reset();

    } catch (error) {
        console.error('Contact form error:', error);
        showMessage(error.message || 'Failed to send message. Please try again.', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});

// Update UI based on authentication state
function updateAuthUI(user) {
    // Update login/signup buttons to show user info
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (user && loginBtn && signupBtn) {
        loginBtn.textContent = user.name || 'Account';
        loginBtn.style.background = 'var(--primary-color)';
        loginBtn.style.color = 'white';
        signupBtn.textContent = 'Logout';
        signupBtn.onclick = handleLogout;
    }
}

// Logout handler
function handleLogout(e) {
    e.preventDefault();
    removeAuthToken();
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (loginBtn && signupBtn) {
        loginBtn.textContent = 'Login';
        loginBtn.style.background = 'transparent';
        loginBtn.style.color = 'var(--text-primary)';
        signupBtn.textContent = 'Sign Up';
        signupBtn.onclick = null;
    }
    
    showMessage('You have been logged out.', 'success');
}

// Check if user is already logged in on page load
window.addEventListener('DOMContentLoaded', async () => {
    // Check server connection
    await initServerCheck();
    
    // Check if user is logged in
    const token = getAuthToken();
    if (token) {
        try {
            const response = await fetch(`${API_BASE_URL}/api/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                updateAuthUI(data.user);
            } else {
                // Token is invalid, remove it
                removeAuthToken();
            }
        } catch (error) {
            console.error('Auth check error:', error);
            removeAuthToken();
        }
    }
});

// Add typing effect to hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Stagger animation for cards
function staggerCards() {
    const cards = document.querySelectorAll('.about-card, .pricing-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transitionDelay = `${index * 0.1}s`;
        }, 100);
    });
}

// Initialize on page load
window.addEventListener('load', () => {
    staggerCards();
    
    // Add initial visible class to hero elements
    setTimeout(() => {
        document.querySelector('.hero-content')?.classList.add('visible');
        document.querySelector('.hero-image')?.classList.add('visible');
    }, 100);
});

// Add scroll progress indicator (optional)
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Add hover effect to pricing cards
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(0) scale(1)';
        } else {
            this.style.transform = 'translateY(0) scale(1.05)';
        }
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
