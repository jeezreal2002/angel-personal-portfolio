/* ================================
   Golden Rhythm - JavaScript
   ================================ */

// Global state
let scrollProgress = 0;
let isMenuOpen = false;
let currentFilter = 'all';

// DOM elements
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
const navOverlay = document.getElementById('nav-overlay');
const scrollProgressBar = document.getElementById('scroll-progress');
const contactForm = document.getElementById('contact-form');

// ================================
// Utility Functions
// ================================

function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func.apply(this, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func.apply(this, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(this, args);
  };
}

function isElementInViewport(el, threshold = 0.1) {
  const rect = el.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  return (
    rect.top <= windowHeight * (1 - threshold) &&
    rect.left <= windowWidth &&
    rect.bottom >= windowHeight * threshold &&
    rect.right >= 0
  );
}

// ================================
// Navigation & Scroll Effects
// ================================

function updateScrollProgress() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  scrollProgress = (winScroll / height) * 100;
  scrollProgressBar.style.width = scrollProgress + '%';
}

function updateNavigation() {
  const scrolled = window.pageYOffset > 50;
  nav.classList.toggle('scrolled', scrolled);
  
  // Update active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

function toggleMobileMenu() {
  isMenuOpen = !isMenuOpen;
  navOverlay.classList.toggle('active', isMenuOpen);
  document.body.classList.toggle('menu-open', isMenuOpen);
  document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  
  // Animate hamburger
  const hamburgerLines = navToggle.querySelectorAll('.hamburger-line');
  if (isMenuOpen) {
    hamburgerLines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    hamburgerLines[1].style.opacity = '0';
    hamburgerLines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
  } else {
    hamburgerLines[0].style.transform = 'none';
    hamburgerLines[1].style.opacity = '1';
    hamburgerLines[2].style.transform = 'none';
  }
}

function handleSmoothScroll(e) {
  e.preventDefault();
  const target = document.querySelector(this.getAttribute('href'));
  if (target) {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    
    // Close mobile menu if open
    if (isMenuOpen) {
      toggleMobileMenu();
    }
  }
}

// ================================
// Intersection Observer Animations
// ================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

function createIntersectionObserver(callback) {
  return new IntersectionObserver(callback, observerOptions);
}

// Hero animations
function initHeroAnimations() {
  const heroElements = document.querySelectorAll('.hero-text > *');
  heroElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.animationDelay = `${0.1 * index}s`;
    
    setTimeout(() => {
      element.style.transition = 'all 0.6s cubic-bezier(0.22, 0.9, 0.31, 1)';
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, 100 * index);
  });
}

// Timeline animation
function animateTimeline(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const timeline = entry.target;
      timeline.classList.add('animate');
      
      const timelineItems = timeline.querySelectorAll('.timeline-item');
      timelineItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('animate');
        }, index * 200);
      });
    }
  });
}

// Card animations
function animateCards(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}

// Skills animation
function animateSkills(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skillBubbles = entry.target.querySelectorAll('.skill-bubble');
      skillBubbles.forEach((bubble, index) => {
        bubble.style.opacity = '0';
        bubble.style.transform = 'scale(0.8) translateY(20px)';
        
        setTimeout(() => {
          bubble.style.transition = 'all 0.6s cubic-bezier(0.22, 0.9, 0.31, 1)';
          bubble.style.opacity = '1';
          bubble.style.transform = 'scale(1) translateY(0)';
        }, index * 100);
      });
    }
  });
}

// ================================
// Achievement Filtering
// ================================

function initAchievementFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const achievementCards = document.querySelectorAll('.achievement-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active filter button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      currentFilter = filter;
      
      // Filter cards with animation
      achievementCards.forEach((card, index) => {
        const categories = card.getAttribute('data-category');
        const shouldShow = filter === 'all' || categories.includes(filter);
        
        setTimeout(() => {
          if (shouldShow) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px) scale(0.95)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        }, index * 50);
      });
    });
  });
}

// ================================
// Certificate Cards Animation
// ================================

function initCertificateCards() {
  const certificateCards = document.querySelectorAll('.certificate-card');
  
  // Add subtle hover animation
  certificateCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.certificate-main-icon');
      if (icon) {
        icon.style.animation = 'pulse 0.5s ease-in-out';
      }
    });
    
    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.certificate-main-icon');
      if (icon) {
        icon.style.animation = '';
      }
    });
  });
}

// ================================
// Form Validation & Submission
// ================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(fieldName, message) {
  const errorElement = document.getElementById(`${fieldName}-error`);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }
}

function clearError(fieldName) {
  const errorElement = document.getElementById(`${fieldName}-error`);
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
  }
}

function validateForm() {
  let isValid = true;
  
  // Clear previous errors
  ['name', 'email', 'message'].forEach(field => clearError(field));
  
  // Validate name
  const name = document.getElementById('name').value.trim();
  if (!name) {
    showError('name', 'Name is required');
    isValid = false;
  }
  
  // Validate email
  const email = document.getElementById('email').value.trim();
  if (!email) {
    showError('email', 'Email is required');
    isValid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'Please enter a valid email address');
    isValid = false;
  }
  
  // Validate message
  const message = document.getElementById('message').value.trim();
  if (!message) {
    showError('message', 'Message is required');
    isValid = false;
  } else if (message.length < 10) {
    showError('message', 'Message must be at least 10 characters long');
    isValid = false;
  }
  
  return isValid;
}

function handleFormSubmission(e) {
  e.preventDefault();
  
  if (!validateForm()) {
    return;
  }
  
  const submitBtn = e.target.querySelector('.btn-submit');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSuccess = submitBtn.querySelector('.btn-success');
  
  // Show loading state
  submitBtn.disabled = true;
  btnText.textContent = 'Sending...';
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Show success state
    btnText.classList.add('hidden');
    btnSuccess.classList.remove('hidden');
    
    // Reset form after 3 seconds
    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      btnText.classList.remove('hidden');
      btnSuccess.classList.add('hidden');
      btnText.textContent = 'Send Message';
    }, 3000);
  }, 2000);
}

// ================================
// Scroll-based Animations
// ================================

function initScrollAnimations() {
  // Cards that fade up on scroll
  const cards = document.querySelectorAll('.glass-card, .achievement-card, .certificate-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
  });
  
  const cardObserver = createIntersectionObserver(animateCards);
  cards.forEach(card => {
    cardObserver.observe(card);
  });
  
  // Timeline animation
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const timelineObserver = createIntersectionObserver(animateTimeline);
    timelineObserver.observe(timeline);
  }
  
  // Skills animation
  const skillsContainer = document.querySelector('.skills-container');
  if (skillsContainer) {
    const skillsObserver = createIntersectionObserver(animateSkills);
    skillsObserver.observe(skillsContainer);
  }
}

// ================================
// About Section Animation
// ================================

function initAboutAnimations() {
  const aboutCard = document.querySelector('.about-card');
  const aboutQuote = document.querySelector('.about-quote');
  
  if (aboutCard) {
    const aboutObserver = createIntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const aboutImage = entry.target.querySelector('.about-image');
          const aboutText = entry.target.querySelector('.about-text');
          
          if (aboutImage) {
            aboutImage.style.transform = 'translateX(-50px)';
            aboutImage.style.opacity = '0';
            setTimeout(() => {
              aboutImage.style.transition = 'all 0.8s cubic-bezier(0.22, 0.9, 0.31, 1)';
              aboutImage.style.transform = 'translateX(0)';
              aboutImage.style.opacity = '1';
            }, 100);
          }
          
          if (aboutText) {
            aboutText.style.transform = 'translateX(50px)';
            aboutText.style.opacity = '0';
            setTimeout(() => {
              aboutText.style.transition = 'all 0.8s cubic-bezier(0.22, 0.9, 0.31, 1)';
              aboutText.style.transform = 'translateX(0)';
              aboutText.style.opacity = '1';
            }, 200);
          }
        }
      });
    });
    
    aboutObserver.observe(aboutCard);
  }
  
  if (aboutQuote) {
    const quoteObserver = createIntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '0';
          entry.target.style.transform = 'translateY(30px)';
          setTimeout(() => {
            entry.target.style.transition = 'all 0.8s cubic-bezier(0.22, 0.9, 0.31, 1)';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, 400);
        }
      });
    });
    
    quoteObserver.observe(aboutQuote);
  }
}

// ================================
// Floating Particles Animation
// ================================

function createFloatingParticles() {
  const particlesContainer = document.querySelector('.floating-particles');
  if (!particlesContainer) return;
  
  const particleCount = 8;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      background: var(--champagne-gold);
      border-radius: 50%;
      opacity: ${Math.random() * 0.08 + 0.02};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: float ${Math.random() * 10 + 15}s ease-in-out infinite;
      animation-delay: ${Math.random() * -15}s;
    `;
    
    particlesContainer.appendChild(particle);
  }
}

// ================================
// Skills Bubble Physics
// ================================

function initSkillsBubblePhysics() {
  const skillBubbles = document.querySelectorAll('.skill-bubble');
  
  skillBubbles.forEach(bubble => {
    let mouseX = 0;
    let mouseY = 0;
    let bubbleX = 0;
    let bubbleY = 0;
    
    bubble.addEventListener('mouseenter', (e) => {
      const rect = bubble.getBoundingClientRect();
      mouseX = e.clientX - rect.left - rect.width / 2;
      mouseY = e.clientY - rect.top - rect.height / 2;
      
      bubble.style.transform = `translate(${mouseX * 0.1}px, ${mouseY * 0.1}px) scale(1.1)`;
    });
    
    bubble.addEventListener('mouseleave', () => {
      bubble.style.transform = 'translate(0, 0) scale(1)';
    });
    
    bubble.addEventListener('mousemove', (e) => {
      const rect = bubble.getBoundingClientRect();
      mouseX = e.clientX - rect.left - rect.width / 2;
      mouseY = e.clientY - rect.top - rect.height / 2;
      
      bubble.style.transform = `translate(${mouseX * 0.1}px, ${mouseY * 0.1}px) scale(1.1)`;
    });
  });
}

// ================================
// Keyboard Navigation
// ================================

function initKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    // ESC key handling
    if (e.key === 'Escape') {
      if (isMenuOpen) {
        toggleMobileMenu();
      }
    }
    
    // Tab navigation improvements
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-navigation');
    }
  });
  
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
  });
}

// ================================
// Performance Optimizations
// ================================

function initPerformanceOptimizations() {
  // Lazy load images
  const images = document.querySelectorAll('img[data-src]');
  
  if (images.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  }
  
  // Throttle scroll events
  const throttledScroll = throttle(() => {
    updateScrollProgress();
    updateNavigation();
  }, 16); // ~60fps
  
  window.addEventListener('scroll', throttledScroll);
}

// ================================
// Event Listeners
// ================================

function initEventListeners() {
  // Mobile menu toggle - with touch support
  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
    navToggle.addEventListener('touchend', (e) => {
      e.preventDefault();
      toggleMobileMenu();
    });
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', handleSmoothScroll);
  });
  
  // Mobile menu overlay links
  document.querySelectorAll('.nav-overlay-link').forEach(link => {
    link.addEventListener('click', handleSmoothScroll);
  });
  
  // Contact form submission
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmission);
    
    // Real-time validation
    const formFields = contactForm.querySelectorAll('input, textarea');
    formFields.forEach(field => {
      field.addEventListener('blur', () => {
        if (field.value.trim()) {
          clearError(field.name);
        }
      });
    });
  }
  
  // Window resize handler
  window.addEventListener('resize', debounce(() => {
    // Close mobile menu on desktop
    if (window.innerWidth > 900 && isMenuOpen) {
      toggleMobileMenu();
    }
  }, 250));
}

// ================================
// Initialization
// ================================

function init() {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    document.body.classList.add('reduced-motion');
  }
  
  // Initialize all features
  initEventListeners();
  initPerformanceOptimizations();
  initKeyboardNavigation();
  initAchievementFiltering();
  initCertificateCards();
  initScrollAnimations();
  initAboutAnimations();
  initSkillsBubblePhysics();
  
  // Create floating particles if motion is allowed
  if (!prefersReducedMotion) {
    createFloatingParticles();
    initHeroAnimations();
  }
  
  // Initial scroll position update
  updateScrollProgress();
  updateNavigation();
  
  console.log('🌟 Golden Rhythm Portfolio initialized successfully!');
}

// ================================
// DOM Content Loaded
// ================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ================================
// Additional Utility Functions
// ================================

// Contact form enhancement with EmailJS (optional)
function initEmailJS() {
  // Uncomment and configure if using EmailJS
  /*
  emailjs.init("YOUR_USER_ID");
  
  function sendEmail(formData) {
    return emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || "Portfolio Contact",
      message: formData.message
    });
  }
  */
}

// Analytics tracking (optional)
function trackEvent(category, action, label) {
  // Uncomment if using Google Analytics
  /*
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: category,
      event_label: label
    });
  }
  */
}

// Service worker registration (optional)
function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  }
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateEmail,
    validateForm,
    throttle,
    debounce,
    isElementInViewport
  };
}
