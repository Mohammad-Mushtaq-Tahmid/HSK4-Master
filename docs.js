
(() => {
  const search = document.querySelector('#docsSearch');
  const navLinks = [...document.querySelectorAll('[data-doc-link]')];
  const sections = [...document.querySelectorAll('[data-doc-section]')];
  const sidebar = document.querySelector('#docsSidebar');
  const year = document.querySelector('#docsYear');

  // Automatically update copyright year
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Documentation search
  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();

    navLinks.forEach((link) => {
      const text = link.textContent.toLowerCase();
      link.hidden = query !== '' && !text.includes(query);
    });
  });

  // Keyboard shortcut: "/" to search
  document.addEventListener('keydown', (event) => {
    if (
      event.key === '/' &&
      !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
    ) {
      event.preventDefault();
      search?.focus();
    }

    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      search.dispatchEvent(new Event('input'));
      search.blur();
    }
  });

  // Close mobile sidebar after clicking a link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => {
        item.classList.toggle('active', item === link);
      });

      sidebar?.classList.remove('is-open');
    });
  });

  // Highlight current section while scrolling
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = '#' + entry.target.id;

        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === currentId
          );
        });
      });
    }, {
      rootMargin: '-15% 0px -70% 0px'
    });

    sections.forEach((section) => observer.observe(section));
  }
})();
