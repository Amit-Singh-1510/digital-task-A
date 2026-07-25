// ApexFlow AI - Accessible Contact Form Validation

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const alertContainer = document.getElementById('form-alert-message');

  if (!contactForm) return;

  // Auto fill plan selector from URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const selectedPlan = urlParams.get('plan');
  if (selectedPlan) {
    const planSelect = document.getElementById('interest-select');
    if (planSelect) {
      planSelect.value = selectedPlan;
    }
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const requiredInputs = contactForm.querySelectorAll('[required]');

    requiredInputs.forEach(input => {
      const errorMsg = input.nextElementSibling;
      if (!input.value.trim() || (input.type === 'email' && !isValidEmail(input.value))) {
        isValid = false;
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.classList.remove('is-invalid');
        input.setAttribute('aria-invalid', 'false');
      }
    });

    if (isValid) {
      if (alertContainer) {
        alertContainer.className = 'form-alert success';
        alertContainer.setAttribute('role', 'alert');
        alertContainer.textContent = 'Thank you! Your message has been routed to our Enterprise team. We will get back to you in under 2 hours.';
        alertContainer.focus();
      }
      contactForm.reset();
    }
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
