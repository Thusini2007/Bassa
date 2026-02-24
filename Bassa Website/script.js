// Main JavaScript for Mr. Basnayake Website
// Handles authentication, navigation, and interactive elements

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // If not login or register page, check authentication
    if (currentPage !== 'login.html' && currentPage !== 'register.html' && currentPage !== '') {
        if (!isUserLoggedIn()) {
            redirectToLogin();
        }
    }
    
    // Initialize page-specific functionality
    initializePage();
});

// Authentication Functions
function isUserLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || '{}');
}

function redirectToLogin() {
    window.location.href = 'login.html';
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
        return true;
    }
    return false;
}

function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        return false;
    }
    
    // Add new user
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Form Handling
function handleLoginForm(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    
    if (login(email, password)) {
        // Login successful - redirect handled in login function
    } else {
        errorMessage.textContent = 'Invalid email or password';
        errorMessage.style.display = 'block';
        
        // Add shake animation to form
        const loginBox = document.querySelector('.login-box');
        loginBox.style.animation = 'shake 0.5s';
        setTimeout(() => {
            loginBox.style.animation = '';
        }, 500);
    }
}

function handleRegisterForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const errorMessage = document.getElementById('error-message');
    
    // Validation
    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match';
        errorMessage.style.display = 'block';
        return;
    }
    
    if (password.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters';
        errorMessage.style.display = 'block';
        return;
    }
    
    if (register(name, email, password)) {
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    } else {
        errorMessage.textContent = 'Email already exists';
        errorMessage.style.display = 'block';
        
        // Add shake animation to form
        const registerBox = document.querySelector('.register-box');
        registerBox.style.animation = 'shake 0.5s';
        setTimeout(() => {
            registerBox.style.animation = '';
        }, 500);
    }
}

// Page Initialization
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'about.html':
            initializeAboutPage();
            break;
        case 'gallery.html':
            initializeGalleryPage();
            break;
        case 'reasons.html':
            initializeReasonsPage();
            break;
        case 'contact.html':
            initializeContactPage();
            break;
        case 'thankyou.html':
            initializeThankYouPage();
            break;
        case 'login.html':
            initializeLoginPage();
            break;
        case 'register.html':
            initializeRegisterPage();
            break;
    }
    
    // Add smooth scrolling to all links
    addSmoothScrolling();
}

// Home Page Initialization
function initializeHomePage() {
    // Add typing effect to welcome message
    const welcomeText = document.querySelector('.welcome-text');
    if (welcomeText) {
        const originalText = welcomeText.textContent;
        welcomeText.textContent = '';
        typeText(welcomeText, originalText, 30);
    }
}

// About Page Initialization
function initializeAboutPage() {
    // Add hover effects to profile cards
    const cards = document.querySelectorAll('.profile-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Gallery Page Initialization
function initializeGalleryPage() {
    // Add hover effects to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Reasons Page Initialization
function initializeReasonsPage() {
    // Floating images animation
    const floatingImages = document.querySelectorAll('.floating-img');
    floatingImages.forEach((img, index) => {
        img.style.animationDelay = `${index * 0.5}s`;
    });
}

// Contact Page Initialization
function initializeContactPage() {
    // Add copy functionality to contact info
    const contactInfos = document.querySelectorAll('.contact-info');
    contactInfos.forEach(info => {
        info.addEventListener('click', function() {
            const text = this.textContent.trim();
            navigator.clipboard.writeText(text).then(() => {
                // Show copied feedback
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                this.style.color = '#00eeff';
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.color = '';
                }, 1000);
            });
        });
        
        info.style.cursor = 'pointer';
        info.title = 'Click to copy';
    });
}

// Thank You Page Initialization
function initializeThankYouPage() {
    // Add heartbeat animation to heart icon
    const heart = document.querySelector('.heart-animation');
    if (heart) {
        heart.style.animation = 'heartbeat 1.5s ease-in-out infinite';
    }
}

// Login Page Initialization
function initializeLoginPage() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }
}

// Register Page Initialization
function initializeRegisterPage() {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterForm);
    }
}

// Utility Functions
function typeText(element, text, delay) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, delay);
        }
    }
    
    type();
}

function addSmoothScrolling() {
    // Add smooth scrolling to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

// Navigation Functions
function navigateTo(page) {
    // Add fade out effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

// Add fade in effect on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// Add CSS for shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// Logout event listener
document.addEventListener('click', function(e) {
    if (e.target.id === 'logout-btn') {
        e.preventDefault();
        logout();
    }
});

// Add page transition effect
document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('page-transition');
    
    // Hamburger menu functionality
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking anywhere outside the menu
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
        
        // Close menu when clicking on a link
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
});