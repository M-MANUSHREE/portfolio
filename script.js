/**
 * Manu Shree M - Developer Portfolio Interactive Scripts
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Protected Image Decryption & Anti-Screenshot System ---

    const heroPhoto = document.getElementById('heroPhoto');
    const aboutAvatar = document.getElementById('aboutAvatar');

    function obscurePhotos(enable) {
        if (heroPhoto) {
            heroPhoto.classList.toggle('privacy-blur', enable);
        }

        if (aboutAvatar) {
            aboutAvatar.classList.toggle('privacy-blur', enable);
        }
    }

    (function renderProtectedPhotos() {
        if (typeof window.__MTRX_ASSET_DATA__ === 'string') {
            try {
                const payload = window.__MTRX_ASSET_DATA__;
                const key = 'MTRX_SECURE_TOKEN_2026';
                const raw = atob(payload);

                let decrypted = '';

                for (let i = 0; i < raw.length; i++) {
                    decrypted += String.fromCharCode(
                        raw.charCodeAt(i) ^ key.charCodeAt(i % key.length)
                    );
                }

                if (decrypted.startsWith('data:image/')) {
                    if (heroPhoto) {
                        heroPhoto.src = decrypted;
                    }

                    if (aboutAvatar) {
                        aboutAvatar.src = decrypted;
                    }
                }

            } catch (err) {
                console.warn('Secure asset decoding notice:', err);
            }
        }
    })();

    // Screenshot Window Focus Loss Obfuscation

    window.addEventListener('blur', () => {
        obscurePhotos(true);
    });

    window.addEventListener('focus', () => {
        obscurePhotos(false);
    });

    document.addEventListener('visibilitychange', () => {
        obscurePhotos(document.hidden);
    });

    // Intercept PrintScreen key

    window.addEventListener('keyup', (e) => {
        if (e.key === 'PrintScreen' || e.keyCode === 44) {
            obscurePhotos(true);

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText('');
                }
            } catch (err) {}

            if (typeof showToast === 'function') {
                showToast(
                    'Protected Media',
                    'Screen capture of personal media is restricted.',
                    2500
                );
            }

            setTimeout(() => {
                obscurePhotos(false);
            }, 1800);
        }
    });

    // Block Save and Print shortcuts

    window.addEventListener('keydown', (e) => {
        if (
            (e.ctrlKey || e.metaKey) &&
            ['s', 'S', 'p', 'P'].includes(e.key)
        ) {
            e.preventDefault();

            if (typeof showToast === 'function') {
                showToast(
                    'Action Restricted',
                    'Saving or printing protected media is disabled.',
                    2500
                );
            }
        }
    });

    // Prevent right-click and dragging on photo shields

    document.querySelectorAll('.photo-shield').forEach(shield => {

        shield.addEventListener('contextmenu', (e) => {
            e.preventDefault();

            if (typeof showToast === 'function') {
                showToast(
                    'Protected Media',
                    'Direct image download is restricted.',
                    2500
                );
            }
        });

        shield.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });

        shield.addEventListener('selectstart', (e) => {
            e.preventDefault();
        });

    });


    // --- 1. Typewriter Effect ---

    const typewriterElement = document.getElementById('typewriter');

    const roles = [
        'Web Developer.',
        'Active Learner.',
        'Creative Problem Solver.',
        'Java & Python Programmer.'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingSpeed = 80;
    const deletingSpeed = 40;
    const delayBetweenRoles = 2000;

    function typeEffect() {

        if (!typewriterElement) {
            return;
        }

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(
                0,
                charIndex - 1
            );

            charIndex--;

        } else {
            typewriterElement.textContent = currentRole.substring(
                0,
                charIndex + 1
            );

            charIndex++;
        }

        let currentSpeed = isDeleting
            ? deletingSpeed
            : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {

            currentSpeed = delayBetweenRoles;
            isDeleting = true;

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            currentSpeed = 400;

        }

        setTimeout(typeEffect, currentSpeed);
    }

    typeEffect();


    // --- 2. Mobile Navigation Menu Toggle ---

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const header = document.getElementById('header');

    if (menuToggle && navLinks) {

        menuToggle.addEventListener('click', (e) => {

            e.stopPropagation();

            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');

        });

        // Close menu when navigation item is clicked

        navLinks.querySelectorAll('.nav-item').forEach(link => {

            link.addEventListener('click', () => {

                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');

            });

        });

        // Close menu when clicking outside

        document.addEventListener('click', (e) => {

            if (
                !navLinks.contains(e.target) &&
                !menuToggle.contains(e.target) &&
                navLinks.classList.contains('active')
            ) {

                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');

            }

        });

    }


    // --- 3. Scroll Progress Bar, Sticky Header & Scrollspy ---

    const scrollProgress = document.getElementById('scrollProgress');
    const backToTopBtn = document.getElementById('backToTopBtn');

    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links .nav-item');

    window.addEventListener('scroll', () => {

        const scrollTop =
            window.scrollY || document.documentElement.scrollTop;

        const docHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const scrollPercent =
            docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        // Progress bar

        if (scrollProgress) {
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        // Sticky header effect

        if (header) {

            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

        }

        // Back to top button visibility

        if (backToTopBtn) {

            if (scrollTop > 350) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }

        }

        // Active navigation scrollspy

        let currentSectionId = '';

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                scrollTop >= sectionTop &&
                scrollTop < sectionTop + sectionHeight
            ) {
                currentSectionId = section.getAttribute('id');
            }

        });

        navItems.forEach(item => {

            item.classList.remove('active');

            if (
                item.getAttribute('href') === `#${currentSectionId}`
            ) {
                item.classList.add('active');
            }

        });

    });

    // Back to top click handler

    if (backToTopBtn) {

        backToTopBtn.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    }


    // --- 4. Technical Skills Category Filter ---

    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {

        tab.addEventListener('click', () => {

            skillTabs.forEach(t => {
                t.classList.remove('active');
            });

            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            skillCards.forEach(card => {

                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {

                    card.style.display = 'flex';

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);

                } else {

                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';

                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);

                }

            });

        });

    });


    // --- 5. Projects Category Filter ---

    const projFilterBtns = document.querySelectorAll('.proj-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projFilterBtns.forEach(btn => {

        btn.addEventListener('click', () => {

            projFilterBtns.forEach(b => {
                b.classList.remove('active');
            });

            btn.classList.add('active');

            const projFilter = btn.getAttribute('data-proj-filter');

            projectCards.forEach(card => {

                const type = card.getAttribute('data-type');

                if (projFilter === 'all' || type === projFilter) {

                    card.style.display = 'flex';

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);

                } else {

                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';

                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);

                }

            });

        });

    });


    // --- 6. In-Page Toast Notification System ---

    const toast = document.getElementById('toastNotification');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');
    const toastClose = document.getElementById('toastClose');

    let toastTimeout = null;

    function showToast(title, message, duration = 4000) {

        if (!toast) {
            return;
        }

        if (toastTitle) {
            toastTitle.textContent = title;
        }

        if (toastMessage) {
            toastMessage.textContent = message;
        }

        toast.classList.add('active');

        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }

        toastTimeout = setTimeout(() => {
            toast.classList.remove('active');
        }, duration);

    }

    if (toastClose) {

        toastClose.addEventListener('click', () => {

            if (toast) {
                toast.classList.remove('active');
            }

        });

    }


    // --- 7. Copy Email Address to Clipboard ---

    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const emailAddress = document.getElementById('emailAddress');

    if (copyEmailBtn && emailAddress) {

        copyEmailBtn.addEventListener('click', async () => {

            const emailText = emailAddress.textContent.trim();

            try {

                await navigator.clipboard.writeText(emailText);

                showToast(
                    'Copied to Clipboard!',
                    `Email address "${emailText}" copied.`
                );

                copyEmailBtn.innerHTML =
                    '<i class="fa-solid fa-check" style="color: #34d399;"></i>';

                setTimeout(() => {

                    copyEmailBtn.innerHTML =
                        '<i class="fa-regular fa-copy"></i>';

                }, 2500);

            } catch (err) {

                // Fallback for older browsers

                const textArea = document.createElement('textarea');

                textArea.value = emailText;

                document.body.appendChild(textArea);

                textArea.select();

                document.execCommand('copy');

                document.body.removeChild(textArea);

                showToast(
                    'Copied to Clipboard!',
                    'Email copied to clipboard.'
                );

            }

        });

    }


    // --- 8. Contact Form Handling ---

    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {

        contactForm.addEventListener('submit', (e) => {

            e.preventDefault();

            const name =
                document.getElementById('name').value.trim();

            const email =
                document.getElementById('email').value.trim();

            const subject =
                document.getElementById('subject').value.trim() ||
                'General Inquiry';

            const message =
                document.getElementById('message').value.trim();

            if (!name || !email || !message) {

                showToast(
                    'Incomplete Form',
                    'Please fill in all required fields.',
                    3000
                );

                return;
            }

            // Simulate sending feedback

            if (submitBtn) {

                submitBtn.disabled = true;

                submitBtn.innerHTML =
                    '<span>Sending Message...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            }

            setTimeout(() => {

                showToast(
                    'Message Sent Successfully!',
                    `Thank you, ${name}! Manu Shree has received your message and will respond promptly.`,
                    5000
                );

                contactForm.reset();

                if (submitBtn) {

                    submitBtn.disabled = false;

                    submitBtn.innerHTML =
                        '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';

                }

            }, 800);

        });

    }


    // --- 9. Smooth Scroll for Anchor Links ---

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener('click', function(e) {

            const targetId = this.getAttribute('href');

            if (targetId === '#') {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                e.preventDefault();

                const offset = 80;

                const elementPosition =
                    targetElement.getBoundingClientRect().top;

                const offsetPosition =
                    elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

            }

        });

    });


    console.log('Manu Shree M Portfolio Loaded Successfully.');

});
