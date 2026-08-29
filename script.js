// script.js – Handles tab switching and smooth scroll reveal animations

document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.tab-btn');
  const sections = {
    autobiography: document.getElementById('autobiography'),
    books: document.getElementById('books')
  };

  const revealElements = document.querySelectorAll('[data-reveal]');

  // Check if IntersectionObserver is supported
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -20px 0px',
      threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    function checkVisibleElements() {
      revealElements.forEach(el => {
        // If element is already in viewport or parent section is visible
        const parentSection = el.closest('section');
        if (parentSection && !parentSection.classList.contains('hidden')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
            revealObserver.unobserve(el);
          } else if (!el.classList.contains('visible')) {
            revealObserver.observe(el);
          }
        }
      });
    }

    // Initial observation
    checkVisibleElements();

    // Tab navigation logic
    function showSection(name) {
      Object.keys(sections).forEach(key => {
        if (sections[key]) {
          sections[key].classList.toggle('hidden', key !== name);
        }
      });
      tabs.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === name);
      });

      // Scroll to top of section smoothly on mobile/desktop
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Trigger reveal check for elements in the newly visible section
      requestAnimationFrame(() => {
        checkVisibleElements();
      });
    }

    tabs.forEach(btn => {
      btn.addEventListener('click', () => showSection(btn.dataset.target));
    });
  } else {
    // Fallback: reveal all elements immediately
    revealElements.forEach(el => el.classList.add('visible'));

    function showSection(name) {
      Object.keys(sections).forEach(key => {
        if (sections[key]) {
          sections[key].classList.toggle('hidden', key !== name);
        }
      });
      tabs.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === name);
      });
    }

    tabs.forEach(btn => {
      btn.addEventListener('click', () => showSection(btn.dataset.target));
    });
  }
});
