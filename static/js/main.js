/**
 * Industrial Solutions - Main JavaScript
 * Engineering & Construction Website
 */

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll behavior
    handleNavbarScroll();
    
    // Initialize counters for stats section
    initCounters();
    
    // Enable Bootstrap tooltips
    initTooltips();
    
    // Form validation
    initFormValidation();
    
    // Add smooth scrolling to anchor links
    initSmoothScroll();
});

/**
 * Handle the navbar background on scroll
 */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-sm');
                navbar.classList.add('py-2');
                navbar.classList.remove('py-3');
            } else {
                navbar.classList.remove('shadow-sm');
                navbar.classList.remove('py-2');
                navbar.classList.add('py-3');
            }
        });
    }
}

/**
 * Initialize counters with animation
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    if (counters.length > 0) {
        // Function to check if element is in viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        
        // Function to animate counter
        function animateCounter() {
            counters.forEach(counter => {
                if (isInViewport(counter) && !counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    const target = +counter.innerText;
                    let count = 0;
                    const inc = target / speed;
                    const updateCount = () => {
                        if (count < target) {
                            count += inc;
                            counter.innerText = Math.ceil(count);
                            setTimeout(updateCount, 1);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                }
            });
        }
        
        // Initial check
        animateCounter();
        
        // Check on scroll
        window.addEventListener('scroll', animateCounter);
    }
}

/**
 * Initialize Bootstrap tooltips
 */
function initTooltips() {
    // Check if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        // Initialize all tooltips
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

/**
 * Initialize form validation
 */
function initFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    if (forms.length > 0) {
        // Loop over them and prevent submission
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', event => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                
                form.classList.add('was-validated');
            }, false);
        });
    }
}

/**
 * Add smooth scrolling to anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Smooth scroll to element
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Update URL without refreshing the page
                history.pushState(null, null, targetId);
            }
        });
    });
}

/**
 * Project filtering functionality
 */
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter projects
    projects.forEach(project => {
        if (category === 'all') {
            project.style.display = 'block';
        } else {
            if (project.getAttribute('data-category') === category) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        }
    });
}

/**
 * Toggle dark mode (if enabled)
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    // Save preference to localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

/**
 * Check for saved dark mode preference
 */
function checkDarkModePreference() {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
    }
}

// Check dark mode preference on initial load
checkDarkModePreference();