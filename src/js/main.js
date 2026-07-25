// ApexFlow AI - Main Accessibility & Navigation JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initAccordions();
});

// Mobile Navigation Drawer with Keyboard Trap & ARIA
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isOpen);
    navMenu.classList.toggle('open', !isOpen);

    if (!isOpen) {
      // Focus first link when opened
      const firstLink = navMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  });

  // Close nav on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
      toggleBtn.focus();
    }
  });
}

// Accessible FAQ Accordion
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const expanded = header.getAttribute('aria-expanded') === 'true';
      const contentId = header.getAttribute('aria-controls');
      const contentEl = document.getElementById(contentId);

      if (!contentEl) return;

      // Close all panels in same group for clean UX
      accordionHeaders.forEach(h => {
        h.setAttribute('aria-expanded', 'false');
        const c = document.getElementById(h.getAttribute('aria-controls'));
        if (c) c.setAttribute('hidden', '');
      });

      // Toggle current panel
      if (!expanded) {
        header.setAttribute('aria-expanded', 'true');
        contentEl.removeAttribute('hidden');
      }
    });

    // Space & Enter key support
    header.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        header.click();
      }
    });
  });
}
