// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileClose = document.querySelector('.mobile-close');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileSubMenuToggles = document.querySelectorAll('.mobile-menu-item-has-children > a');

    // Toggle mobile menu
    function toggleMobileMenu() {
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    // Toggle submenus
    function toggleSubMenu(e) {
        e.preventDefault();
        const subMenu = this.nextElementSibling;
        const icon = this.querySelector('i');

        if (subMenu && subMenu.classList.contains('mobile-sub-menu')) {
            subMenu.classList.toggle('active');
            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        }
    }

    // Close mobile menu when clicking outside
    function closeMobileMenu(e) {
        if (mobileNav.classList.contains('active') &&
            !mobileNav.contains(e.target) &&
            !mobileMenuToggle.contains(e.target)) {
            toggleMobileMenu();
        }
    }

    // Event listeners
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    if (mobileClose) {
        mobileClose.addEventListener('click', toggleMobileMenu);
    }

    mobileSubMenuToggles.forEach(toggle => {
        toggle.addEventListener('click', toggleSubMenu);
    });

    // Close mobile menu when clicking on regular links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a:not(.mobile-menu-item-has-children > a)');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    // Close when clicking outside
    document.addEventListener('click', closeMobileMenu);

    // Responsive image loading
    function optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('error', function () {
                this.style.backgroundColor = '#f0f0f0';
            });
        });
    }

    // Handle window resize for responsive behavior
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            // Close mobile menu if resizing to desktop
            if (window.innerWidth > 992 && mobileNav.classList.contains('active')) {
                toggleMobileMenu();
            }
        }, 250);
    });

    // Touch support for mobile devices
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }

    // Smooth scroll for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Optimize fonts for mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        document.body.classList.add('is-mobile');
    }

    optimizeImages();
});

// Responsive utility functions
window.ResponsiveUtils = {
    // Check if device is mobile
    isMobile: function () {
        return window.innerWidth <= 768;
    },

    // Check if device is tablet
    isTablet: function () {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    },

    // Check if device is desktop
    isDesktop: function () {
        return window.innerWidth > 1024;
    },

    // Get viewport info
    getViewport: function () {
        return {
            width: window.innerWidth,
            height: window.innerHeight,
            isMobile: window.innerWidth <= 768,
            isTablet: window.innerWidth > 768 && window.innerWidth <= 1024,
            isDesktop: window.innerWidth > 1024
        };
    }
};