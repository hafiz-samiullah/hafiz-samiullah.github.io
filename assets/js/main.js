(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');

  function setNav(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('click', function (event) {
      if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNav(false);
    });
  }

  const filters = document.getElementById('filters');
  const filterButtons = filters ? Array.from(filters.querySelectorAll('.filter-button')) : [];
  const cards = Array.from(document.querySelectorAll('.archive-card[data-category]'));
  const filterStatus = document.getElementById('filter-status');

  function applyFilter(button) {
    if (!button || !filterStatus) return;
    const filter = button.getAttribute('data-filter');

    filterButtons.forEach(function (item) {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    let visible = 0;
    cards.forEach(function (card) {
      const show = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterStatus.textContent = button.textContent.trim() + ': ' + visible + ' projects';
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button);
    });
  });

  function initScrollUI() {
    const nav = document.querySelector('.nav');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href*="#"]'));
    const linksById = {};
    const sections = [];
    const pagePath = window.location.pathname.replace(/\/$/, '');

    navLinks.forEach(function (link) {
      const url = new URL(link.href, window.location.href);
      if (url.pathname.replace(/\/$/, '') !== pagePath) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const section = id ? document.getElementById(id) : null;
      if (section) {
        linksById[id] = link;
        sections.push(section);
      }
    });

    if (sections.length === 0) return;

    let ticking = false;

    function update() {
      const offset = (nav ? nav.offsetHeight : 0) + 24;
      let activeId = null;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= offset) activeId = section.id;
      });

      navLinks.forEach(function (link) {
        link.classList.remove('active');
      });
      if (activeId && linksById[activeId]) linksById[activeId].classList.add('active');
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }

  initScrollUI();
})();
