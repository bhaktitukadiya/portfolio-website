/* ==========================================================================
   ALEX VANCE PORTFOLIO - INTERACTIVE JAVASCRIPT ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. PARTICLE CANVAS ENGINE
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let mouse = { x: null, y: null, radius: 150 };

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;

        // Move cursor spotlight glow element
        const glow = document.getElementById('cursor-glow');
        if (glow) {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        }
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;
            this.baseAlpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = `rgba(99, 102, 241, ${this.baseAlpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        const count = Math.floor((canvas.width * canvas.height) / 18000);
        for (let i = 0; i < count; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();
    window.addEventListener('resize', initParticles);

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            // Connect nearby particles
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 - distance / 1100})`;
                    ctx.lineWidth = 0.6;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ----------------------------------------------------------------------
    // 2. ANIMATED TYPING EFFECT
    // ----------------------------------------------------------------------
    const typingTextEl = document.getElementById('typing-text');
    const titles = [
        'BCA 5th Semester Student',
        'Aspiring Web Developer',
        'Frontend & Web Enthusiast',
        'Python & JS Learner'
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typingTextEl) return;
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typingTextEl.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingTextEl.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();

    // ----------------------------------------------------------------------
    // 3. THEME SWITCHER & LOCAL STORAGE
    // ----------------------------------------------------------------------
    const themeBtn = document.getElementById('theme-btn');
    const themeMenu = document.getElementById('theme-menu');
    const themeOptions = document.querySelectorAll('.theme-option');

    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateActiveThemeUI(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            themeMenu.classList.toggle('show');
        });
    }

    document.addEventListener('click', () => {
        if (themeMenu) themeMenu.classList.remove('show');
    });

    themeOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const selectedTheme = opt.getAttribute('data-set-theme');
            document.documentElement.setAttribute('data-theme', selectedTheme);
            localStorage.setItem('portfolio-theme', selectedTheme);
            updateActiveThemeUI(selectedTheme);
            showToast(`Theme changed to ${opt.textContent.trim()}`);
        });
    });

    function updateActiveThemeUI(theme) {
        themeOptions.forEach(opt => {
            if (opt.getAttribute('data-set-theme') === theme) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 4. NAVBAR SCROLL & MOBILE DRAWER
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const hamburger = document.getElementById('hamburger');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawer = document.getElementById('close-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => mobileDrawer.classList.add('open'));
    }
    if (closeDrawer) {
        closeDrawer.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    }
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });

    // ----------------------------------------------------------------------
    // 5. ANIMATED STATS COUNTER
    // ----------------------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let count = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.ceil(count);
                        }
                    }, 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) statsObserver.observe(statsSection);

    // ----------------------------------------------------------------------
    // 6. SKILL CATEGORY TABS FILTER
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.skill-tabs .tab-btn');
    const skillCards = document.querySelectorAll('.skills-grid .skill-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-tab');
            skillCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    card.style.display = 'none';
                }
            });
        });
    });

    // ----------------------------------------------------------------------
    // 7. PROJECT FILTER & MODAL POPUP
    // ----------------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.project-filters .filter-btn');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Detailed project content database for Bhakti Tukadiya's Tech Showcase
    const projectsData = {
        '1': {
            title: 'PHP & MySQL Academic Portal',
            category: 'PHP & Web Stack',
            image: 'assets/project-ai.jpg',
            description: 'Full-stack web application designed for BCA academic record management, student authentication, attendance tracking, and MySQL relational database queries.',
            tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
            highlights: [
                'Secure user login & session management with PHP.',
                'Relational schema design with foreign key constraints in MySQL.',
                'Dynamic dashboard showing course marks and attendance statistics.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        },
        '2': {
            title: 'C++ Data Structures & Algorithm Engine',
            category: 'C++ & DS Core',
            image: 'assets/project-saas.jpg',
            description: 'Performance-optimized C++ application illustrating fundamental data structures including Stacks, Queues, Linked Lists, Trees, and Sorting Benchmark comparisons.',
            tech: ['C++', 'Data Structures (DS)', 'OOP', 'Algorithms'],
            highlights: [
                'Object-oriented C++ classes for Linked Lists, Binary Trees, and Stacks.',
                'Sorting algorithm benchmark tool comparing Bubble, Selection, Quick, and Merge sort.',
                'Interactive memory allocation pointers visualizer.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        },
        '3': {
            title: 'J2EE Servlets & Oracle SQL*Plus System',
            category: 'Advanced Java (J2EE)',
            image: 'assets/project-ecommerce.jpg',
            description: 'Enterprise Java web application developed using Servlets, JavaServer Pages (JSP), and Oracle SQL*Plus database via JDBC connection pooling.',
            tech: ['Advanced Java (J2EE)', 'Servlets/JSP', 'JDBC', 'SQL*Plus (Oracle)'],
            highlights: [
                'MVC web architecture separating Servlet controllers and JSP view pages.',
                'JDBC connection handling for querying SQL*Plus database.',
                'Session handling and request dispatcher routing.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        },
        '4': {
            title: 'ASP.NET & C# Web Application Portal',
            category: 'ASP.NET & C#',
            image: 'assets/project-ai.jpg',
            description: 'Interactive web platform constructed with ASP.NET (.NET Framework) and C#, integrating C# code-behind logic with SQL Server database controls.',
            tech: ['ASP.NET', 'C#', 'SQL Server', 'Web Forms / MVC'],
            highlights: [
                'C# server-side controls and event-driven postback handling.',
                'Database GridView binding with SQL Server data provider.',
                'Master Page layout template for seamless navigation.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        },
        '5': {
            title: 'Python Academic Automation & Toolkit',
            category: 'Python Lab',
            image: 'assets/project-saas.jpg',
            description: 'Automation toolkit developed in Python to handle file processing, assignment data parsing, and automated student task calculation routines.',
            tech: ['Python', 'Scripting', 'Automation', 'File I/O'],
            highlights: [
                'Automated file sorting & directory organization scripts.',
                'Dataset parsing with Python built-in modules.',
                'Interactive study timer and deadline scheduler utility.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        },
        '6': {
            title: 'Vanilla JS & CSS3 Interactive Dashboard',
            category: 'Web Stack',
            image: 'assets/project-ecommerce.jpg',
            description: 'Ultra-fast, responsive web interface built with HTML5, CSS3 Grid/Flexbox, and pure Vanilla JavaScript without external framework bloat.',
            tech: ['HTML5', 'CSS3 Grid', 'JavaScript (ES6+)', 'Canvas API'],
            highlights: [
                '60fps HTML5 Canvas particle background animation.',
                '4 custom CSS color theme switcher with local storage persistence.',
                'Filterable grid and modal popup dialog system.'
            ],
            demoUrl: '#',
            repoUrl: 'https://github.com/bhaktitukadiya'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');

    document.querySelectorAll('.open-modal-btn, .view-project-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pId = btn.getAttribute('data-project');
            const data = projectsData[pId];
            if (!data) return;

            modalBody.innerHTML = `
                <div class="modal-project-img-wrapper" style="border-radius:14px; overflow:hidden; margin-bottom:1.5rem;">
                    <img src="${data.image}" alt="${data.title}" style="width:100%; height:260px; object-fit:cover;">
                </div>
                <span class="sub-heading" style="margin-bottom:0.5rem;">${data.category}</span>
                <h2 style="font-size:1.8rem; margin-bottom:1rem;">${data.title}</h2>
                <p style="color:var(--text-muted); margin-bottom:1.5rem;">${data.description}</p>

                <h4 style="margin-bottom:0.6rem;">Key Technical Features</h4>
                <ul style="list-style:disc; padding-left:1.2rem; color:var(--text-muted); margin-bottom:1.5rem;">
                    ${data.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>

                <h4 style="margin-bottom:0.6rem;">Technologies Used</h4>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:2rem;">
                    ${data.tech.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>

                <div style="display:flex; gap:1rem;">
                    <a href="${data.demoUrl}" class="btn btn-primary demo-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
                    <a href="${data.repoUrl}" target="_blank" class="btn btn-glass"><i class="fa-brands fa-github"></i> GitHub Code</a>
                </div>
            `;

            projectModal.classList.add('show');
            projectModal.setAttribute('aria-hidden', 'false');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeProjectModal);
    }

    function closeProjectModal() {
        if (projectModal) {
            projectModal.classList.remove('show');
            projectModal.setAttribute('aria-hidden', 'true');
        }
    }

    // ----------------------------------------------------------------------
    // 8. RESUME MODAL
    // ----------------------------------------------------------------------
    const resumeBtn = document.getElementById('open-resume-btn');
    const resumeModal = document.getElementById('resume-modal');
    const resumeClose = document.getElementById('resume-modal-close');
    const resumeOverlay = document.getElementById('resume-modal-overlay');

    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            resumeModal.classList.add('show');
            resumeModal.setAttribute('aria-hidden', 'false');
        });
    }
    if (resumeClose) {
        resumeClose.addEventListener('click', () => {
            resumeModal.classList.remove('show');
            resumeModal.setAttribute('aria-hidden', 'true');
        });
    }
    if (resumeOverlay) {
        resumeOverlay.addEventListener('click', () => {
            resumeModal.classList.remove('show');
            resumeModal.setAttribute('aria-hidden', 'true');
        });
    }

    // ----------------------------------------------------------------------
    // 9. TESTIMONIALS SLIDER
    // ----------------------------------------------------------------------
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(n) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    }
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => goToSlide(idx));
    });

    function startAutoSlide() {
        slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
    }
    startAutoSlide();

    // ----------------------------------------------------------------------
    // 10. CONTACT FORM & COPY TO CLIPBOARD
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                contactForm.reset();
                showToast('Thank you! Your message has been sent successfully.', 'success');
            }, 1500);
        });
    }

    // Copy to clipboard buttons
    document.querySelectorAll('[data-copy], #copy-email-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy') || btn.getAttribute('data-email');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied "${textToCopy}" to clipboard!`);
                }).catch(() => {
                    showToast('Failed to copy text', 'error');
                });
            }
        });
    });

    // Live preview demo links trigger message
    document.querySelectorAll('.demo-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Opening live demo environment...');
        });
    });

    // ----------------------------------------------------------------------
    // 11. TOAST NOTIFICATION SYSTEM
    // ----------------------------------------------------------------------
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-30px)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // ----------------------------------------------------------------------
    // 12. REALTIME FOOTER CLOCK
    // ----------------------------------------------------------------------
    const clockEl = document.getElementById('local-time');
    const yearEl = document.getElementById('year');

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    function updateClock() {
        if (!clockEl) return;
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' });
        clockEl.textContent = `${timeString} PST`;
    }
    updateClock();
    setInterval(updateClock, 1000);
});
