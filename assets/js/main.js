(() => {
  'use strict';

  const header = document.getElementById('header');
  const navbar = document.getElementById('navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelectorAll('.nav-link, .brand a[data-section]');
  const sections = document.querySelectorAll('.page-section');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const modal = document.getElementById('imageModal');
  const modalImage = modal?.querySelector('img');
  const modalClose = modal?.querySelector('.modal-close');

  function closeMenu() {
    navbar.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }

  function setActiveLink(sectionId) {
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  function showSection(sectionId, updateHash = true) {
    closeMenu();

    if (sectionId === 'inicio') {
      header.classList.remove('header-top');
      sections.forEach((section) => section.classList.remove('section-show'));
      setActiveLink('inicio');
      if (updateHash) history.pushState(null, '', '#inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    header.classList.add('header-top');
    sections.forEach((section) => section.classList.toggle('section-show', section.id === sectionId));
    setActiveLink(sectionId);
    if (updateHash) history.pushState(null, '', `#${sectionId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showSection(link.dataset.section);
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');

      portfolioItems.forEach((item) => {
        const visible = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !visible);
      });
    });
  });

  portfolioItems.forEach((item) => {
    item.addEventListener('click', () => {
      const image = item.querySelector('img');
      modalImage.src = image.src;
      modalImage.alt = image.alt;
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    });
  });

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalImage.src = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      if (modal.classList.contains('show')) closeModal();
    }
  });

  window.addEventListener('load', () => {
    const initial = window.location.hash.replace('#', '') || 'inicio';
    showSection(initial, false);
  });
})();
