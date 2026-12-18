document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initActiveNavigation();
    initRevealAnimations();
    initHeaderState();
});

function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme || 'dark');

    toggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.dataset.colorScheme || 'dark';
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
}

function applyTheme(theme) {
    const toggle = document.querySelector('.theme-toggle');
    const icon = document.querySelector('.theme-toggle__icon');
    document.documentElement.dataset.colorScheme = theme;
    localStorage.setItem('theme', theme);

    if (icon) icon.textContent = theme === 'dark' ? '☼' : '◐';
    if (toggle) toggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
}

function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.nav__menu');
    if (!toggle || !menu) return;

    const setMenuState = (isOpen) => {
        menu.classList.toggle('mobile-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        toggle.querySelector('.mobile-menu__icon').textContent = isOpen ? '×' : '+';
        document.body.classList.toggle('menu-open', isOpen);
    };

    toggle.addEventListener('click', () => setMenuState(!menu.classList.contains('mobile-open')));
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuState(false)));
    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) setMenuState(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuState(false);
    });
}

function initActiveNavigation() {
    const links = [...document.querySelectorAll('.nav__link')];
    const sections = links
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach((element) => element.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
}

function initHeaderState() {
    const header = document.querySelector('.header');
    if (!header) return;

    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
}
