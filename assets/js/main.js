/* ============================================================
   VALENCIA TIERRA AVENTURAS V2 — main.js
   Vanilla JS, sin dependencias
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Navbar: scroll state ────────────────────────────────
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile hamburger ────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    if (!navbar || !hamburger) return;
    navbar.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Abrir menú');
  };

  const openMenu = () => {
    if (!navbar || !hamburger) return;
    navbar.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Cerrar menú');
  };

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      navbar.classList.contains('is-open') ? closeMenu() : openMenu();
    });
  }

  // Cerrar menú al hacer click en un link
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbar && navbar.classList.contains('is-open')) {
      closeMenu();
      hamburger && hamburger.focus();
    }
  });

  // ── Smooth scroll con offset de navbar ──────────────────
  const navHeight = 72;
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  });

  // ── Reveal on scroll ────────────────────────────────────
  const revealTargets = [
    '.section-header',
    '.card',
    '.trust-bar__item',
    '.sobre-juan__img-col',
    '.sobre-juan__content',
    '.proceso__step',
    '.testimonio',
    '.sos__item',
    '.grupos__content',
    '.contacto__info',
    '.form'
  ];

  const revealEls = document.querySelectorAll(revealTargets.join(','));
  revealEls.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ── Formulario de contacto ──────────────────────────────
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = form.querySelector('#nombre');
      const actividad = form.querySelector('#actividad');
      const telefono = form.querySelector('#telefono');

      // Validación básica
      let isValid = true;
      [nombre, actividad, telefono].forEach(field => {
        if (!field) return;
        if (!field.value.trim()) {
          field.style.borderBottomColor = '#E8611A';
          isValid = false;
        } else {
          field.style.borderBottomColor = '';
        }
      });

      if (!isValid) return;

      // TODO: sustituir por integración real (EmailJS, Formspree, backend propio)
      // Por ahora solo feedback visual
      if (formSuccess) {
        formSuccess.classList.add('is-visible');
        setTimeout(() => formSuccess.classList.remove('is-visible'), 6000);
      }
      form.reset();
    });

    // Limpiar estilos de error al escribir
    form.querySelectorAll('.form__input').forEach(input => {
      input.addEventListener('input', () => {
        input.style.borderBottomColor = '';
      });
    });
  }

  // ── Año dinámico en footer (opcional) ───────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
