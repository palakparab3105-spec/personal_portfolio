/**
 * Alex Mercer Portfolio JS Code
 * Handles interactivity, animations, theme switching, and form logic.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================
       1. CUSTOM INTERACTIVE CURSOR (DESKTOP ONLY)
       ========================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    
    // Check if the device supports touch (to avoid cursor glitches on mobile)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice && cursor && cursorGlow) {
        document.body.style.cursor = 'none'; // Hide native cursor
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let glowX = 0, glowY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly show the cursors when moving
            cursor.style.opacity = '1';
            cursorGlow.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorGlow.style.opacity = '0';
        });
        
        // Smooth cursor interpolation (RequestAnimationFrame)
        const animateCursor = () => {
            // Inner Dot - fast tracking
            cursorX += (mouseX - cursorX) * 0.2;
            cursor.style.transform = `translate(${cursorX}px, ${cursorY += (mouseY - cursorY) * 0.2}px) translate(-50%, -50%)`;
            
            // Outer Glow - slow tracking (lag effect)
            glowX += (mouseX - glowX) * 0.1;
            cursorGlow.style.transform = `translate(${glowX}px, ${glowY += (mouseY - glowY) * 0.1}px) translate(-50%, -50%)`;
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();
        
        // Add shrink/expand hover effects for interactive elements
        const hoverables = document.querySelectorAll('a, button, .btn, .social-icon, .project-card, .skill-tab-btn, .filter-btn, input, textarea');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-active');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-active');
            });
        });
    } else {
        // Fallback for touch devices: hide custom cursor markup
        if (cursor) cursor.style.display = 'none';
        if (cursorGlow) cursorGlow.style.display = 'none';
    }

    /* ==========================================================
       2. LIGHT/DARK THEME TOGGLE
       ========================================================== */
    const themeBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;
    
    // Check saved local storage preference, default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }
    
    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    /* ==========================================================
       3. HERO TYPING ANIMATION
       ========================================================== */
    const typedTextSpan = document.getElementById('typed-text');
    const words = ["AI/ML Specialist", "Full-Stack Developer", "Flask Coder", "Technology Enthusiast"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newWordDelay = 2000; // Delay between words
    let wordIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (charIndex < words[wordIndex].length) {
            typedTextSpan.textContent += words[wordIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, typingSpeed + 300);
        }
    }
    
    // Start writing after page load
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    /* ==========================================================
       4. SCROLL EVENTS: NAVBAR SCROLL & ACTIVE NAV LINKS & BACK TO TOP
       ========================================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const progressPath = document.querySelector('.progress-circle path');
    
    let pathLength = 0;
    if (progressPath) {
        pathLength = progressPath.getTotalLength();
        progressPath.style.transition = 'none';
        progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
    }
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Sticky Header styling on scroll
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scrollspy active tab highlight
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active-link');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active-link');
            }
        });
        
        // Floating Back-to-Top circular scroll progress indicator
        if (backToTopBtn && progressPath) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
            
            // Calculate progress scroll ratio
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scrollY / maxScroll) * pathLength;
            progressPath.style.strokeDashoffset = progress;
        }
    });
    
    // Click Back to top action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================
       5. MOBILE NAVIGATION HAMBURGER MENU
       ========================================================== */
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu on navigation click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================
       6. SKILLS TAB SYSTEM & DYNAMIC PROGRESS BARS
       ========================================================== */
    const skillTabs = document.querySelectorAll('.skill-tab-btn');
    const skillContents = document.querySelectorAll('.skill-tab-content');
    
    // Handle tab toggle switching
    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            skillTabs.forEach(t => t.classList.remove('active'));
            skillContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            const activeContent = document.getElementById(`tab-${targetTab}`);
            if (activeContent) {
                activeContent.classList.add('active');
                // Trigger animation check on the new active tab elements
                animateSkillBars(activeContent);
            }
        });
    });
    
    // Animates progress bars inside container based on data attributes
    function animateSkillBars(container) {
        const bars = container.querySelectorAll('.skill-progress-bar');
        bars.forEach(bar => {
            const targetProgress = bar.getAttribute('data-progress');
            bar.style.width = targetProgress;
        });
    }
    
    // Reset widths on active components initially to handle Scroll Reveal triggers
    const allProgressBars = document.querySelectorAll('.skill-progress-bar');
    allProgressBars.forEach(bar => bar.style.width = '0%');

    /* ==========================================================
       7. INTERSECTION OBSERVER FOR SCROLL REVEAL & STATS COUNTERS
       ========================================================== */
    
    // Set up scroll reveal elements observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // If it's the skills section, animate visible skill bars
                if (entry.target.classList.contains('about-skills')) {
                    const activeTabContent = document.querySelector('.skill-tab-content.active');
                    if (activeTabContent) animateSkillBars(activeTabContent);
                }
                
                // If it contains stats, animate counter statistics
                if (entry.target.classList.contains('about-info')) {
                    animateStatCounters();
                }
                
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Stats counter animation logic
    function animateStatCounters() {
        const stats = document.querySelectorAll('.stat-num');
        stats.forEach(stat => {
            const targetVal = parseInt(stat.getAttribute('data-val'), 10);
            const duration = 2000; // Counter total duration in ms
            const startVal = 0;
            let currentVal = startVal;
            const startTime = performance.now();
            
            const count = (timestamp) => {
                const elapsed = timestamp - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quadratic progress formula
                const easeOutQuad = progress * (2 - progress);
                currentVal = Math.floor(easeOutQuad * (targetVal - startVal) + startVal);
                
                stat.textContent = currentVal;
                
                if (progress < 1) {
                    requestAnimationFrame(count);
                } else {
                    stat.textContent = targetVal;
                }
            };
            
            requestAnimationFrame(count);
        });
    }

    /* ==========================================================
       8. DYNAMIC PROJECTS GRID FILTER
       ========================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from buttons, apply to this one
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            const grid = document.querySelector('.projects-grid');
            if (grid) grid.style.opacity = '0.3'; // Brief transition fade out
            
            setTimeout(() => {
                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.classList.remove('hide');
                        // Reset scroll reveal animation if hidden before
                        card.classList.add('reveal-active');
                    } else {
                        card.classList.add('hide');
                    }
                });
                
                if (grid) grid.style.opacity = '1'; // Transition fade back in
            }, 250);
        });
    });

    /* ==========================================================
       9. CONTACT FORM INTERACTIVE LOGIC (MOCK SUBMISSION SCREEN)
       ========================================================== */
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success-overlay');
    const successCloseBtn = document.getElementById('success-close-btn');
    const submitBtn = document.getElementById('form-submit-btn');
    
    if (contactForm && successOverlay) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Quick input validation checklist
            const nameVal = document.getElementById('form-name').value.trim();
            const emailVal = document.getElementById('form-email').value.trim();
            const subjectVal = document.getElementById('form-subject').value.trim();
            const messageVal = document.getElementById('form-message').value.trim();
            
            if (!nameVal || !emailVal || !subjectVal || !messageVal) {
                return; // HTML required checks usually catch this
            }
            
            // Set loading text and visual spinner in button
            const origHTML = submitBtn.innerHTML;
            submitBtn.style.pointerEvents = 'none';
            submitBtn.innerHTML = `<span>Sending Message...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>`;
            
            // Simulate API request network latency (1.5s)
            setTimeout(() => {
                // Show Success overlay panel
                successOverlay.classList.add('active');
                
                // Clear input values
                contactForm.reset();
                
                // Reset inputs floating label status by triggering change event fallback
                const inputs = contactForm.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.blur();
                });
                
                // Reset Button text
                submitBtn.style.pointerEvents = 'auto';
                submitBtn.innerHTML = origHTML;
            }, 1500);
        });
        
        // Success panel Close button resets form panel
        if (successCloseBtn) {
            successCloseBtn.addEventListener('click', () => {
                successOverlay.classList.remove('active');
            });
        }
    }
});
