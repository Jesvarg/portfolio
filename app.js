// Inicializar Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    initializeApp();
});

function initializeApp() {
    // Inicializar funcionalidades
    initThemeToggle();
    initSmoothScrolling();
    initScrollAnimations();
    initMobileMenu();
    initSkillsAnimation();
    initHeaderScroll();
}

// ========================================
// TEMA OSCURO/CLARO
// ========================================
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('.theme-toggle__icon');
    
    // Obtener tema guardado o usar preferencia del sistema
    let savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    let currentTheme = savedTheme || systemTheme;
    
    // Aplicar tema inicial
    applyTheme(currentTheme);
    updateThemeIcon(currentTheme);
    
    // Event listener para el toggle
    themeToggle.addEventListener('click', () => {
        currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Agregar animación suave al cambio
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-color-scheme', theme);
    document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-toggle__icon');
    if (!themeIcon) return;
    
    const iconName = theme === 'dark' ? 'sun' : 'moon';
    themeIcon.setAttribute('data-lucide', iconName);
    
    // Recrear el icono específico
    setTimeout(() => {
        lucide.createIcons();
    }, 50);
}

// ========================================
// NAVEGACIÓN SUAVE
// ========================================
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Actualizar navegación activa
                updateActiveNavLink(targetId);
                
                // Cerrar menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });
    
    // Actualizar navegación activa al hacer scroll
    window.addEventListener('scroll', throttle(updateActiveNavOnScroll, 100));
}

function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === activeId) {
            link.classList.add('active');
        }
    });
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const header = document.querySelector('.header');
    const headerHeight = header ? header.offsetHeight : 0;
    const scrollPosition = window.scrollY + headerHeight + 100;
    
    let activeSection = null;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            activeSection = `#${sectionId}`;
        }
    });
    
    if (activeSection) {
        updateActiveNavLink(activeSection);
    }
}

// ========================================
// ANIMACIONES DE SCROLL
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animación especial para skills
                if (entry.target.classList.contains('skills')) {
                    setTimeout(() => animateSkillBars(), 300);
                }
                
                // Animación staggered para cards
                if (entry.target.classList.contains('projects__grid')) {
                    setTimeout(() => animateProjectCards(), 200);
                }
                
                if (entry.target.classList.contains('skills__grid')) {
                    setTimeout(() => animateSkillCards(), 200);
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.section__header, .about__content, .skills, .projects__grid, .skills__grid, .contact__content');
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}


function animateProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}


// ========================================
// MENÚ MÓVIL
// ========================================
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav__menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('mobile-open');
            
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
        
        // Cerrar menú al hacer clic en un enlace
        const mobileLinks = navMenu.querySelectorAll('.nav__link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Cerrar menú al redimensionar ventana
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        });
    }
}

function openMobileMenu() {
    const navMenu = document.querySelector('.nav__menu');
    const mobileIcon = document.querySelector('.mobile-menu__icon');
    
    if (navMenu) navMenu.classList.add('mobile-open');
    if (mobileIcon) {
        mobileIcon.setAttribute('data-lucide', 'x');
        lucide.createIcons();
    }
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const navMenu = document.querySelector('.nav__menu');
    const mobileIcon = document.querySelector('.mobile-menu__icon');
    
    if (navMenu) navMenu.classList.remove('mobile-open');
    if (mobileIcon) {
        mobileIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    }
    
    // Restaurar scroll del body
    document.body.style.overflow = '';
}

// ========================================
// HEADER SCROLL EFFECT
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', throttle(() => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    }, 100));
}


// ========================================
// ANIMACIÓN DE SKILLS
// ========================================
function initSkillsAnimation() {
    const skillsSection = document.querySelector('.skills');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// ========================================
// UTILIDADES
// ========================================
function throttle(func, wait) {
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
// EFECTOS ADICIONALES
// ========================================

// Mejorar la experiencia de navegación
window.addEventListener('load', () => {
    // Forzar scroll al top en carga
    window.scrollTo(0, 0);
    
    // Inicializar iconos una vez más por seguridad
    setTimeout(() => {
        lucide.createIcons();
    }, 100);
});


// Manejar errores de JavaScript
window.addEventListener('error', (e) => {
    console.error('Error en la aplicación:', e.error);
});

// Mostrar un mensaje amigable en la consola
console.log('%c¡Hola! 👋', 'color: #21808C; font-size: 20px; font-weight: bold;');
console.log('%cGracias por visitar mi portafolio. Si tienes alguna pregunta, no dudes en contactarme', 'color: #626C71; font-size: 14px;');