// script.js – adds .visible class to elements with data-reveal when they enter viewport

document.addEventListener('DOMContentLoaded', function () {
  const revealElements = document.querySelectorAll('[data-reveal]');
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.1 // 10% visible
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // stop observing after reveal
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});

// Tab navigation logic using classes to avoid inline style overrides
const tabs = document.querySelectorAll('.tab-btn');
const sections = { 
  autobiography: document.getElementById('autobiography'), 
  books: document.getElementById('books') 
};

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
