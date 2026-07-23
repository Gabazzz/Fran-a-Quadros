/* ================================================================
   França & Quadros — script.js
   - Scroll reveal via IntersectionObserver
   - Header shrink on scroll
   - Active nav highlighting
   - Mobile nav toggle
   - Contact form → WhatsApp redirect
   ================================================================ */

(function () {
  'use strict';

  // ----------------------------------------------------------------
  // SCROLL REVEAL
  // ----------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          const delay = Math.min(i * 70, 280);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ----------------------------------------------------------------
  // HEADER — SCROLL EFFECT
  // ----------------------------------------------------------------
  const header = document.getElementById('site-header');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  // ----------------------------------------------------------------
  // ACTIVE NAV LINK (highlight section in view)
  // ----------------------------------------------------------------
  const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
  const sectionsForNav = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (sectionsForNav.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        });
      },
      { threshold: 0.35, rootMargin: '-60px 0px 0px 0px' }
    );

    sectionsForNav.forEach(s => navObserver.observe(s));
  }

  // ----------------------------------------------------------------
  // MOBILE NAV TOGGLE
  // ----------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const mainNav   = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    const openNav = () => {
      mainNav.classList.add('open');
      navToggle.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Fechar menu');
      document.body.style.overflow = 'hidden';
    };

    const closeNav = () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menu');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', () => {
      mainNav.classList.contains('open') ? closeNav() : openNav();
    });

    // Close nav when a link is clicked
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    // Close nav on Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) closeNav();
    });
  }

  // ----------------------------------------------------------------
  // CONTACT FORM → WHATSAPP
  // ----------------------------------------------------------------
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name    = document.getElementById('name').value.trim();
      const phone   = (document.getElementById('phone')?.value || '').trim();
      const subject = (document.getElementById('subject')?.value || '').trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !message) {
        alert('Por favor, preencha o nome e a mensagem antes de enviar.');
        return;
      }

      const parts = [`Olá, meu nome é ${name}.`];
      if (phone)   parts.push(`Meu telefone: ${phone}.`);
      if (subject) parts.push(`Assunto: ${subject}.`);
      parts.push(message);

      const text = encodeURIComponent(parts.join(' '));
      window.open(`https://wa.me/559184930298?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }

})();
