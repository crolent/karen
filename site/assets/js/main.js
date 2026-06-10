/* Advance Dermaesthetics By Karen — interactions */
(function () {
  'use strict';

  // ---- Navbar scroll state ----
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu ----
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      })
    );
  }

  // ---- Scroll reveal ----
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // ---- Animated counters ----
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = parseFloat(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const dur = 1600;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target % 1 === 0 ? Math.floor(eased * target) : (eased * target).toFixed(1);
            el.textContent = val + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          cio.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  // ---- Contact form (front-end only) ----
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Thank you — your message has been received. We will be in touch shortly.';
        note.style.display = 'block';
      }
      form.reset();
    });
  }

  // ---- Booking forms (front-end only) ----
  document.querySelectorAll('form.js-booking, #booking-form').forEach((booking) => {
    const dateInput = booking.querySelector('input[type="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
    booking.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = booking.querySelector('.form-note');
      const nameField = booking.querySelector('input[name="name"]');
      const first = ((nameField && nameField.value) || '').trim().split(' ')[0] || 'there';
      if (note) {
        note.textContent =
          'Thank you, ' + first + '! Your appointment request has been received. We will confirm your booking by email or phone within 24 hours.';
        note.style.display = 'block';
      }
      booking.reset();
      if (note) note.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // ---- Services category filter ----
  const filterBtns = document.querySelectorAll('.svc-filter-btn');
  const catSections = document.querySelectorAll('.svc-cat-section');
  if (filterBtns.length && catSections.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        catSections.forEach((sec) => {
          const show = f === 'all' || sec.dataset.cat === f;
          sec.classList.toggle('hide', !show);
          if (show) {
            sec.classList.remove('in');
            requestAnimationFrame(() => sec.classList.add('in'));
          }
        });
      });
    });
  }

  // ---- Footer year ----
  const yr = document.querySelector('#year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
