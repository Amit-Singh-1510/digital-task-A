// ApexFlow AI - Interactive Pricing Switch & ROI Calculator

document.addEventListener('DOMContentLoaded', () => {
  initPricingSwitch();
  initRoiCalculator();
});

function initPricingSwitch() {
  const switchBtn = document.querySelector('.pricing-switch');
  const priceElements = document.querySelectorAll('.pricing-amount');
  const periodElements = document.querySelectorAll('.pricing-period');

  if (!switchBtn || !priceElements.length) return;

  switchBtn.addEventListener('click', () => {
    const isAnnual = switchBtn.getAttribute('aria-checked') === 'true';
    const nextState = !isAnnual;

    switchBtn.setAttribute('aria-checked', nextState);

    // Update active label styling
    const monthlyLabel = document.getElementById('label-monthly');
    const annualLabel = document.getElementById('label-annual');
    if (monthlyLabel && annualLabel) {
      monthlyLabel.classList.toggle('active', !nextState);
      annualLabel.classList.toggle('active', nextState);
    }

    // Dynamic price values update
    priceElements.forEach(el => {
      const monthlyPrice = el.getAttribute('data-monthly');
      const annualPrice = el.getAttribute('data-annual');
      const numberSpan = el.querySelector('.amount-num');
      
      if (numberSpan) {
        numberSpan.textContent = nextState ? annualPrice : monthlyPrice;
      }
    });

    periodElements.forEach(el => {
      el.textContent = nextState ? '/mo (billed annually)' : '/mo';
    });
  });

  // Keyboard accessibility for switch
  switchBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      switchBtn.click();
    }
  });
}

function initRoiCalculator() {
  const teamSizeInput = document.getElementById('roi-team-size');
  const hoursInput = document.getElementById('roi-hours');
  const savingsDisplay = document.getElementById('roi-savings-output');

  if (!teamSizeInput || !hoursInput || !savingsDisplay) return;

  function calculateSavings() {
    const teamSize = parseInt(teamSizeInput.value, 10) || 10;
    const hoursSavedPerWeek = parseInt(hoursInput.value, 10) || 15;
    const avgHourlyRate = 65; // $65/hr average engineer/ops cost

    const annualSavings = teamSize * hoursSavedPerWeek * 52 * avgHourlyRate;
    savingsDisplay.textContent = '$' + annualSavings.toLocaleString('en-US');
  }

  teamSizeInput.addEventListener('input', calculateSavings);
  hoursInput.addEventListener('input', calculateSavings);
  calculateSavings();
}
