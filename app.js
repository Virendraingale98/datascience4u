// Data Science Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSkillBars();
    initContactForm();
    initScrollAnimations();
    initProjectButtons();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Smooth scrolling for navigation links - Fixed version
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = 80; // Fixed navbar height
                const offsetTop = targetSection.offsetTop - navbarHeight;
                
                // Use native smooth scrolling
                window.scrollTo({
                    top: Math.max(0, offsetTop),
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar && window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(252, 252, 249, 0.95)';
        } else if (navbar) {
            navbar.style.backgroundColor = 'var(--color-surface)';
        }
    });
}

// Skill bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;

    function animateSkillBars() {
        if (skillsAnimated) return;
        
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, index * 100 + 300);
        });
        skillsAnimated = true;
    }

    // Use Intersection Observer to trigger animation when skills section is visible
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
            }
        });
    }, { threshold: 0.3 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
}

// Contact form validation and handling
function initContactForm() {
    const form = document.getElementById('contact-form');
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');

    if (!form) return;

    // Form validation rules
    const validators = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Please enter a valid name (letters only, minimum 2 characters)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        subject: {
            required: true,
            minLength: 5,
            message: 'Subject must be at least 5 characters long'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Message must be at least 10 characters long'
        }
    };

    // Validate individual field
    function validateField(fieldName, value) {
        const rules = validators[fieldName];
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        if (!errorElement) return true;
        
        if (rules.required && !value.trim()) {
            errorElement.textContent = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
            return false;
        }
        
        if (rules.minLength && value.length < rules.minLength) {
            errorElement.textContent = rules.message;
            return false;
        }
        
        if (rules.pattern && !rules.pattern.test(value)) {
            errorElement.textContent = rules.message;
            return false;
        }
        
        errorElement.textContent = '';
        return true;
    }

    // Real-time validation
    [nameField, emailField, subjectField, messageField].forEach(field => {
        if (field) {
            field.addEventListener('blur', function() {
                validateField(this.name, this.value);
            });

            field.addEventListener('input', function() {
                const errorElement = document.getElementById(`${this.name}-error`);
                if (errorElement && errorElement.textContent) {
                    errorElement.textContent = '';
                }
            });
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: nameField ? nameField.value : '',
            email: emailField ? emailField.value : '',
            subject: subjectField ? subjectField.value : '',
            message: messageField ? messageField.value : ''
        };
        
        let isValid = true;
        
        // Validate all fields
        Object.keys(formData).forEach(field => {
            if (!validateField(field, formData[field])) {
                isValid = false;
            }
        });
        
        if (isValid) {
            showFormSuccess();
            form.reset();
        }
    });

    function showFormSuccess() {
        const successDiv = document.createElement('div');
        successDiv.className = 'alert alert-success';
        successDiv.style.cssText = `
            background-color: rgba(var(--color-success-rgb), 0.1);
            color: var(--color-success);
            padding: var(--space-16);
            border-radius: var(--radius-base);
            margin-bottom: var(--space-16);
            border: 1px solid rgba(var(--color-success-rgb), 0.3);
            animation: slideDown 0.3s ease-out;
        `;
        successDiv.textContent = 'Thank you for your message! I\'ll get back to you soon.';
        
        form.parentNode.insertBefore(successDiv, form);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, 5000);
        
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.skill-item, .project-card, .about-text, .contact-info');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Project buttons functionality - Enhanced version
function initProjectButtons() {
    // Wait a bit for DOM to be fully ready
    setTimeout(() => {
        const projectButtons = document.querySelectorAll('.project-btn');
        console.log('Found project buttons:', projectButtons.length);
        
        projectButtons.forEach((button, index) => {
            // Remove any existing event listeners
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
            
            newButton.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('Button clicked:', index);
                
                const projectCard = this.closest('.project-card');
                if (projectCard) {
                    const projectTitle = projectCard.querySelector('h3');
                    if (projectTitle) {
                        showProjectModal(projectTitle.textContent.trim(), projectCard);
                    }
                } else {
                    console.error('Project card not found for button:', this);
                }
            });
        });
    }, 100);
}

// Project modal functionality - Enhanced version
function showProjectModal(title, projectCard) {
    console.log('Opening modal for:', title);
    
    // Remove any existing modal first
    const existingModal = document.querySelector('.project-modal');
    if (existingModal) {
        existingModal.remove();
    }

    // Get project data safely
    const descriptionElement = projectCard.querySelector('p');
    const description = descriptionElement ? descriptionElement.textContent : 'Project description not available.';
    const techElements = projectCard.querySelectorAll('.tech-tag');
    const techTags = Array.from(techElements).map(tag => tag.textContent.trim());

    // Add keyframe animations to document head if they don't exist
    if (!document.querySelector('#modal-animations')) {
        const style = document.createElement('style');
        style.id = 'modal-animations';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            @keyframes slideDown {
                from { transform: translateY(-10px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Create modal elements
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
        animation: fadeIn 0.3s ease-out;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background-color: var(--color-surface);
        border-radius: var(--radius-lg);
        padding: 32px;
        max-width: 600px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        box-shadow: var(--shadow-lg);
        animation: slideUp 0.3s ease-out;
    `;

    modalContent.innerHTML = `
        <button class="modal-close" style="
            position: absolute;
            top: 16px;
            right: 16px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: var(--color-text-secondary);
            padding: 8px;
            border-radius: var(--radius-base);
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.2s ease;
        " onmouseover="this.style.backgroundColor='var(--color-secondary)'" onmouseout="this.style.backgroundColor='transparent'">&times;</button>
        
        <h2 style="color: #3498db; margin-bottom: 16px; margin-right: 50px; font-size: 28px;">${title}</h2>
        
        <p style="color: var(--color-text-secondary); line-height: 1.6; margin-bottom: 24px; font-size: 16px;">
            ${description}
        </p>
        
        <h4 style="color: #2c3e50; margin-bottom: 12px; font-size: 18px;">Technologies Used:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
            ${techTags.map(tech => `
                <span style="
                    background-color: var(--color-bg-1);
                    color: #3498db;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 14px;
                    border: 1px solid rgba(52, 152, 219, 0.2);
                    font-weight: 500;
                ">${tech}</span>
            `).join('')}
        </div>
        
        <div style="background-color: var(--color-bg-2); padding: 16px; border-radius: 8px; margin-bottom: 24px; border-left: 4px solid #3498db;">
            <p style="margin: 0; font-style: italic; color: var(--color-text-secondary); font-size: 14px;">
                This is a demo portfolio. In a real scenario, this would link to the actual project repository, live demo, or detailed case study.
            </p>
        </div>
        
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <a href="https://github.com/alexjohnson" target="_blank" class="btn btn--primary" style="
                text-decoration: none; 
                background-color: #3498db; 
                color: white; 
                padding: 12px 24px; 
                border-radius: 8px; 
                font-weight: 500;
                transition: background-color 0.2s ease;
            " onmouseover="this.style.backgroundColor='#2980b9'" onmouseout="this.style.backgroundColor='#3498db'">
                View on GitHub
            </a>
            <button class="modal-demo-btn" style="
                border: 1px solid #3498db; 
                color: #3498db; 
                background: transparent;
                padding: 12px 24px; 
                border-radius: 8px; 
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
            " onmouseover="this.style.backgroundColor='#3498db'; this.style.color='white'" onmouseout="this.style.backgroundColor='transparent'; this.style.color='#3498db'">
                Live Demo
            </button>
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Get elements after they're added to DOM
    const closeBtn = modalContent.querySelector('.modal-close');
    const demoBtn = modalContent.querySelector('.modal-demo-btn');

    // Close modal functionality
    function closeModal() {
        document.body.style.overflow = 'auto';
        if (modal.parentNode) {
            modal.remove();
        }
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (demoBtn) {
        demoBtn.addEventListener('click', () => {
            alert('Demo functionality - In a real portfolio, this would open the live project demo.');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC key to close modal
    const escHandler = function(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    console.log('Modal created and displayed');
}

// Add loading state management
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-tagline');
        heroElements.forEach((el, index) => {
            if (el) {
                el.style.animationDelay = `${index * 0.2}s`;
                el.classList.add('fade-in-up');
            }
        });
    }, 100);
});

// Add resize handler for responsive adjustments
window.addEventListener('resize', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth > 768 && hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});