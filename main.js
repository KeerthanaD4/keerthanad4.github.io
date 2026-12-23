document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    if (window.AOS && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.AOS.init({ duration: 650, once: true });
    }
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('.back-to-top');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.navbar-nav .nav-link'));
    function updateNavigation() {
        const scrollY = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', scrollY > 100);
        if (backToTop) backToTop.classList.toggle('active', scrollY > 300);
        let current = sections[0] && sections[0].id;
        sections.forEach(function (section) {
            if (section.offsetTop <= scrollY + 150) current = section.id;
        });
        navLinks.forEach(function (link) {
            const active = link.getAttribute('href') === '#' + current;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', updateNavigation, { passive: true });
    updateNavigation();
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            const menu = document.getElementById('navbarNav');
            const toggler = document.querySelector('.navbar-toggler');
            if (menu && menu.classList.contains('show') && toggler) toggler.click();
        });
    });
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const projects = Array.from(document.querySelectorAll('.project-item'));
    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            const filter = button.dataset.filter;
            buttons.forEach(function (other) {
                const active = other === button;
                other.classList.toggle('active', active);
                other.setAttribute('aria-pressed', String(active));
            });
            projects.forEach(function (project) {
                const categories = (project.dataset.category || '').split(/\s+/);
                project.hidden = filter !== 'all' && !categories.includes(filter);
            });
        });
    });
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            const fields = new FormData(form);
            const subject = String(fields.get('subject') || '');
            const body = String(fields.get('message') || '') + '\n\nFrom: ' +
                String(fields.get('name') || '') + '\nEmail: ' + String(fields.get('email') || '');
            window.location.href = 'mailto:keerthanadevhari37@gmail.com?subject=' +
                encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        });
    }
    const year = document.getElementById('currentYear');
    if (year) year.textContent = new Date().getFullYear();
});
