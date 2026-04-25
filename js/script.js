// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeAOS();
    initializeCursor();
    initializeNavigation();
    initializeMobileNavigation(); // Enhanced mobile navigation
    initializeTheme();
    initializeForms();
    initializeProjects();
    initializeBackToTop();
    initializeTechFilter();
    initializeNewsletter();
    initializeProjectFilters();
    initializeViewMore();
    initializeParticles();
    initializeVideoSection();
    initializeScrollIndicator();
    initializeFormValidation();
});

// ========================================
// AOS SCROLL ANIMATIONS
// ========================================
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            easing: 'ease-in-out',
            delay: 100,
            disable: window.innerWidth < 768
        });
    }
}

// ========================================
// CUSTOM CURSOR
// ========================================
function initializeCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.1;
        cursorY += dy * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    const clickables = document.querySelectorAll(
        'a, button, .btn, .tech-item, .project-card, .filter-btn, .category-btn, .playlist-item, .video-play-pause'
    );
    
    clickables.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.backgroundColor = 'rgba(255, 87, 34, 0.1)';
            cursor.style.borderColor = 'var(--accent-light)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'transparent';
            cursor.style.borderColor = 'var(--accent)';
        });
    });
    
    // Disable cursor on mobile
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
    }
}

// ========================================
// MAIN NAVIGATION
// ========================================
function initializeNavigation() {
    const navLinks = document.querySelectorAll('[data-page]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.dataset.page;
            showPage(targetPage);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.substring(1) || 'home';
        showPage(hash);
    });
}

// ========================================
// ENHANCED MOBILE NAVIGATION
// ========================================
function initializeMobileNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    if (!navToggle || !navMenu) return;
    
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    
    // Toggle menu
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu(navToggle, navMenu, overlay);
    });
    
    // Close menu when clicking overlay
    overlay.addEventListener('click', () => {
        closeMobileMenu(navToggle, navMenu, overlay);
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu(navToggle, navMenu, overlay);
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('show')) {
            closeMobileMenu(navToggle, navMenu, overlay);
        }
    });
    
    // Handle resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('show')) {
            closeMobileMenu(navToggle, navMenu, overlay);
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('show') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            closeMobileMenu(navToggle, navMenu, overlay);
        }
    });
}

function toggleMobileMenu(toggle, menu, overlay) {
    toggle.classList.toggle('active');
    menu.classList.toggle('show');
    overlay.classList.toggle('show');
    document.body.style.overflow = menu.classList.contains('show') ? 'hidden' : '';
}

function closeMobileMenu(toggle, menu, overlay) {
    toggle.classList.remove('active');
    menu.classList.remove('show');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
}

// ========================================
// PAGE SHOW/HIDE
// ========================================
window.showPage = function(pageId) {
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('[data-page]');
    
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.opacity = '0';
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        setTimeout(() => {
            targetPage.style.opacity = '1';
        }, 50);
    }
    
    navLinks.forEach(link => {
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    if (typeof AOS !== 'undefined') {
        setTimeout(() => {
            AOS.refresh();
        }, 100);
    }
    
    history.pushState(null, null, `#${pageId}`);
    
    // Close mobile menu if open
    const navMenu = document.querySelector('.nav-links');
    const navToggle = document.getElementById('nav-toggle');
    const overlay = document.querySelector('.nav-overlay');
    if (navMenu?.classList.contains('show')) {
        closeMobileMenu(navToggle, navMenu, overlay);
    }
};

// ========================================
// THEME TOGGLE
// ========================================
function initializeTheme() {
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = themeBtn?.querySelector('i');
    
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeBtn?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Switched to ${newTheme} mode`, 'info');
    });
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('#theme-btn i');
    if (themeIcon) {
        themeIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
}

// ========================================
// TECH STACK FILTER
// ========================================
function initializeTechFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const techItems = document.querySelectorAll('.tech-item');
    
    if (!categoryBtns.length || !techItems.length) return;
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            let visibleCount = 0;
            
            techItems.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                    visibleCount++;
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
            
            showToast(`Showing ${visibleCount} technologies`, 'info');
        });
    });
    
    // Animate level bars
    techItems.forEach(item => {
        const levelFill = item.querySelector('.level-fill');
        if (levelFill) {
            const width = levelFill.style.width;
            levelFill.style.width = '0';
            setTimeout(() => {
                levelFill.style.width = width;
            }, 500);
        }
    });
}

// ========================================
// VIDEO SECTION
// ========================================
function initializeVideoSection() {
    const video = document.getElementById('it-video');
    if (!video) return;
    
    const playPauseBtn = document.querySelector('.video-play-pause');
    const playlistItems = document.querySelectorAll('.playlist-item');
    const videoTitle = document.querySelector('.video-title span');
    const videoDuration = document.querySelector('.video-duration span');
    
    // Video sources
    const videoSources = [
        {
            src: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'The Evolution of Information Technology',
            duration: '5:30'
        },
        {
            src: 'https://www.w3schools.com/html/movie.mp4',
            title: 'A Day in the Life of an IT Student',
            duration: '4:15'
        },
        {
            src: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'Top 5 Programming Languages to Learn',
            duration: '6:30'
        },
        {
            src: 'https://www.w3schools.com/html/movie.mp4',
            title: 'Future of Technology 2025',
            duration: '8:20'
        },
        {
            src: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'How to Start Your IT Career',
            duration: '5:45'
        }
    ];
    
    // Play/Pause functionality
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => toggleVideoPlayback(video, playPauseBtn));
    }
    
    // Video events
    video.addEventListener('play', () => updatePlayButton(playPauseBtn, 'pause'));
    video.addEventListener('pause', () => updatePlayButton(playPauseBtn, 'play'));
    video.addEventListener('ended', () => handleVideoEnd(video, playPauseBtn, playlistItems));
    
    // Playlist functionality
    playlistItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            playlistItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const videoSrc = videoSources[index]?.src || videoSources[0].src;
            const sourceElement = video.querySelector('source');
            
            if (sourceElement) {
                sourceElement.src = videoSrc;
                video.load();
                video.play();
                
                if (videoTitle) {
                    videoTitle.textContent = videoSources[index]?.title || videoSources[0].title;
                }
                
                if (videoDuration) {
                    videoDuration.textContent = (videoSources[index]?.duration || videoSources[0].duration) + ' mins';
                }
            }
            
            showToast(`Now playing: ${videoSources[index]?.title}`, 'info');
        });
    });
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && document.activeElement !== video) {
            e.preventDefault();
            toggleVideoPlayback(video, playPauseBtn);
        }
    });
}

function toggleVideoPlayback(video, button) {
    if (video.paused) {
        video.play();
        updatePlayButton(button, 'pause');
    } else {
        video.pause();
        updatePlayButton(button, 'play');
    }
}

function updatePlayButton(button, state) {
    if (!button) return;
    button.innerHTML = state === 'play' 
        ? '<i class="fa-solid fa-play"></i>' 
        : '<i class="fa-solid fa-pause"></i>';
}

function handleVideoEnd(video, button, playlistItems) {
    updatePlayButton(button, 'play');
    
    const activeItem = document.querySelector('.playlist-item.active');
    const nextItem = activeItem?.nextElementSibling;
    
    if (nextItem) {
        nextItem.click();
    } else {
        const firstItem = playlistItems[0];
        if (firstItem) {
            firstItem.click();
        }
    }
}

// ========================================
// FORM HANDLING
// ========================================
function initializeForms() {
    const contactForm = document.getElementById('contact-form');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('input[placeholder*="Name"]')?.value;
    const email = form.querySelector('input[type="email"]')?.value;
    const message = form.querySelector('textarea')?.value;
    
    if (!name || !email || !message) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    showToast('Message sent successfully!', 'success');
    form.reset();
}

function handleLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]')?.value;
    const password = form.querySelector('input[type="password"]')?.value;
    
    if (!email || !password) {
        showToast('Please enter both email and password', 'error');
        return;
    }
    
    showToast('Login successful! Redirecting...', 'success');
    setTimeout(() => showPage('home'), 1500);
}

function handleRegister(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('input[placeholder*="Name"]')?.value;
    const email = form.querySelector('input[type="email"]')?.value;
    const password = form.querySelectorAll('input[type="password"]')[0]?.value;
    const confirmPassword = form.querySelectorAll('input[type="password"]')[1]?.value;
    
    if (!name || !email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 8) {
        showToast('Password must be at least 8 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    showToast('Account created successfully!', 'success');
    setTimeout(() => showPage('login'), 1500);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========================================
// FORM VALIDATION
// ========================================
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                showToast('Please fill out this field', 'error');
            });
        });
    });
}

// ========================================
// DYNAMIC PROJECTS
// ========================================
function initializeProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;
    
    const projects = [
        {
            title: 'Enhanced Static Output.pdf',
            category: 'web',
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500',
            description: 'A personal profile page introducing Zara Embanacido as an IT student.',
            tech: ['HTML', 'CSS', 'W3C'],
            demoLink: 'https://drive.google.com/file/d/18_gGZF7zPR4EkzDF273L66YnixwCDY4f/view',
            codeLink: '#'
        },
        {
            title: 'Zara_Output.pdf',
            category: 'app',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
            description: 'Expanded personal introduction highlighting Zara\'s personality and classes.',
            tech: ['HTML', 'CSS', 'W3C'],
            demoLink: 'https://drive.google.com/file/d/1mN8_rXloJyRuH_Izub-hWGxWXzJEh6KA/view',
            codeLink: '#'
        },
        {
            title: 'WS101_T1_2_3.pdf',
            category: 'database',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500',
            description: 'User persona profile for a college student task management platform.',
            tech: ['Canva', 'Image', 'Figma'],
            demoLink: 'https://drive.google.com/file/d/1SE0hvyxlX_1xehQ0ZsR-_uSSIFb0Cq6A/view',
            codeLink: '#'
        },
        {
            title: 'WS101_ChatBot_Quiz.pdf',
            category: 'web',
            image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500',
            description: 'Timed quiz interface about the solar system.',
            tech: ['CSS', 'HTML', 'API'],
            demoLink: 'https://drive.google.com/file/d/1_5fcLYfjUhnnfC5mlvHp8ljs7KdYUQvd/view',
            codeLink: '#'
        },
        {
            title: 'my_home_and_story_page.pdf',
            category: 'web',
            image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500',
            description: 'Children story about Oliver the rabbit and Chirpy the bird.',
            tech: ['HTML', 'CSS', 'API'],
            demoLink: 'https://drive.google.com/file/d/17tgWYkTjPw4CG8yXE3kNg-lva4faWfRj/view',
            codeLink: '#'
        },
        {
            title: 'zara.pdf',
            category: 'app',
            image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=500',
            description: 'Login page with password visibility toggle feature.',
            tech: ['HTML', 'CSS', 'W3C'],
            demoLink: 'https://drive.google.com/file/d/1E506SBOh7tIaFNC932WhtOtArBAWugDf/view',
            codeLink: '#'
        }
    ];

    function getCategoryIcon(category) {
        const icons = {
            web: 'fa-globe',
            app: 'fa-mobile-screen',
            database: 'fa-database',
            ui: 'fa-paint-brush'
        };
        return icons[category] || 'fa-code';
    }

    function getCategoryName(category) {
        const names = {
            web: 'Web Development',
            app: 'Mobile App',
            database: 'Database',
            ui: 'UI/UX Design'
        };
        return names[category] || category;
    }

    function renderProjects(filter = 'all') {
        const filteredProjects = filter === 'all' 
            ? projects 
            : projects.filter(project => project.category === filter);
        
        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `
                <div class="no-projects">
                    <i class="fa-solid fa-folder-open"></i>
                    <h3>No projects found</h3>
                    <p>No projects available in this category yet.</p>
                </div>
            `;
            return;
        }

        projectsGrid.innerHTML = filteredProjects.map((project, index) => `
            <div class="project-card" data-cat="${project.category}" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <span class="project-category">
                        <i class="fa-solid ${getCategoryIcon(project.category)}"></i>
                        ${getCategoryName(project.category)}
                    </span>
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech-stack">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.demoLink}" class="project-link preview" target="_blank" rel="noopener noreferrer">
                            <i class="fa-solid fa-eye"></i> Live Demo
                        </a>
                        <a href="${project.codeLink}" class="project-link code" target="_blank" rel="noopener noreferrer">
                            <i class="fa-brands fa-github"></i> View Code
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
        
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    renderProjects();
    window.projectRender = renderProjects;
}

// ========================================
// PROJECT FILTERS
// ========================================
function initializeProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            const projectsGrid = document.getElementById('projects-grid');
            const projects = projectsGrid?.querySelectorAll('.project-card');
            
            if (projects) {
                let visibleCount = 0;
                projects.forEach(project => {
                    if (filter === 'all' || project.dataset.cat === filter) {
                        project.style.display = 'flex';
                        visibleCount++;
                    } else {
                        project.style.display = 'none';
                    }
                });
                
                showToast(`Showing ${visibleCount} projects`, 'info');
            }
        });
    });
}

// ========================================
// VIEW MORE PROJECTS
// ========================================
function initializeViewMore() {
    const viewMoreBtn = document.getElementById('view-more-projects');
    if (!viewMoreBtn) return;
    
    viewMoreBtn.addEventListener('click', () => {
        showToast('Loading more projects...', 'info');
        
        setTimeout(() => {
            showToast('More projects coming soon!', 'success');
        }, 1500);
    });
}

// ========================================
// NEWSLETTER FORM
// ========================================
function initializeNewsletter() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && isValidEmail(email)) {
                showToast('Thank you for subscribing!', 'success');
                form.reset();
            } else {
                showToast('Please enter a valid email address', 'error');
                emailInput.focus();
            }
        });
    });
}

// ========================================
// BACK TO TOP BUTTON
// ========================================
function initializeBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// SCROLL INDICATOR
// ========================================
function initializeScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    scrollIndicator?.addEventListener('click', () => {
        const nextSection = document.querySelector('.tech-stack-section');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = 'toast show';
    
    const backgrounds = {
        error: 'linear-gradient(135deg, #ff6b6b, #ee5253)',
        success: 'linear-gradient(135deg, #10ac84, #1dd1a1)',
        info: 'var(--gradient)'
    };
    
    toast.style.background = backgrounds[type] || backgrounds.info;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

window.showToast = showToast;

// ========================================
// PARTICLES BACKGROUND
// ========================================
function initializeParticles() {
    const particlesContainer = document.getElementById('particles-js');
    if (typeof particlesJS !== 'undefined' && particlesContainer) {
        particlesJS('particles-js', {
            particles: {
                number: { 
                    value: 30, 
                    density: { 
                        enable: true, 
                        value_area: 800 
                    } 
                },
                color: { value: '#ff5722' },
                shape: { type: 'circle' },
                opacity: { 
                    value: 0.2, 
                    random: true 
                },
                size: { 
                    value: 2, 
                    random: true 
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ff5722',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { 
                        enable: true, 
                        mode: 'repulse' 
                    },
                    onclick: { 
                        enable: true, 
                        mode: 'push' 
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
}

// ========================================
// RESIZE HANDLER
// ========================================
window.addEventListener('resize', () => {
    // Refresh AOS
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
    
    // Handle cursor on resize
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.display = window.innerWidth <= 768 ? 'none' : 'block';
    }
    
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.querySelector('.nav-links');
        const navToggle = document.getElementById('nav-toggle');
        const overlay = document.querySelector('.nav-overlay');
        
        if (navMenu?.classList.contains('show')) {
            closeMobileMenu(navToggle, navMenu, overlay);
        }
    }
});

// ========================================
// WELCOME MESSAGE & INITIAL PAGE
// ========================================
window.addEventListener('load', () => {
    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome to Zara Embanacido Portfolio', 'info');
    }, 1000);
    
    // Check for hash in URL
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
    }
    
    // Preload images
    preloadImages();
});

function preloadImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        const src = img.getAttribute('data-src');
        if (src) {
            img.src = src;
        }
    });
}

// ========================================
// ERROR HANDLING
// ========================================
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    
    // Don't show toast for every error (avoid spam)
    if (e.target.tagName !== 'IMG' && e.target.tagName !== 'LINK') {
        showToast('An error occurred. Please refresh the page.', 'error');
    }
});

// ========================================
// UTILITY FUNCTIONS
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ========================================
window.showToast = showToast;
window.showPage = showPage;
window.debounce = debounce;