/**
 * 
 * This JavaScript file assists in retrieving and validating information from the form.
 */
const serviceOptions = document.querySelectorAll('.service-option');
const serviceBadges = document.getElementById('serviceBadges');
const mealOptions = document.querySelectorAll('.meal-option');
const totalBox = document.getElementById('totalBox');
const afterCareCheckbox = document.getElementById('svc-aftercare');
const dinnerCheckbox = document.getElementById('meal-dinner');
const mealDinnerLabel = document.getElementById('mealDinnerLabel');

function formatCurrency(n) {
  let str = String(n);
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function refreshBadges() {
  serviceBadges.innerHTML = '';
  serviceOptions.forEach(opt => {
    if (opt.checked) {
      const span = document.createElement('span');
      span.className = 'badge bg-primary service-badge';
      span.textContent = opt.value + ' ×';
      span.title = 'Click to remove';
      span.addEventListener('click', () => {
        opt.checked = false;
        opt.dispatchEvent(new Event('change'));
      });
      serviceBadges.appendChild(span);
    }
  });
}

function calculateTotal() {
  let total = 0;
  serviceOptions.forEach(opt => { if (opt.checked) total += Number(opt.dataset.price); });
  mealOptions.forEach(m => { if (m.checked) total += Number(m.dataset.price); });
  totalBox.textContent = 'Total: $' + formatCurrency(total);
}

function syncDinnerAvailability() {
  if (afterCareCheckbox.checked) {
    dinnerCheckbox.removeAttribute('disabled');
    mealDinnerLabel.classList.remove('disabled-label');
  } else {
    dinnerCheckbox.checked = false;
    dinnerCheckbox.setAttribute('disabled', '');
    mealDinnerLabel.classList.add('disabled-label');
  }
}

serviceOptions.forEach(opt => {
  opt.addEventListener('change', () => {
    refreshBadges();
    syncDinnerAvailability();
    calculateTotal();
  });
});

mealOptions.forEach(m => m.addEventListener('change', calculateTotal));

document.addEventListener('DOMContentLoaded', () => {
  refreshBadges();
  syncDinnerAvailability();
  calculateTotal();
});


(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {

      // The form’s default Bootstrap validation
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      /* --- CUSTOM VALIDATION: SERVICES REQUIRED --- */
      const selectedServices = Array.from(serviceOptions)
        .filter(opt => opt.checked)
        .map(opt => opt.value);

      const serviceError = document.getElementById("serviceError");
      const servicesToggleBtn = document.getElementById("servicesToggleBtn");

      if (selectedServices.length === 0) {
        serviceError.classList.remove("d-none");
        servicesToggleBtn.classList.add("border-danger", "text-danger");
        event.preventDefault();
        event.stopPropagation();
      } else {
        serviceError.classList.add("d-none");
        servicesToggleBtn.classList.remove("border-danger", "text-danger");
      }

      form.classList.add('was-validated');

      if (!form.checkValidity() || selectedServices.length === 0) return;

      const meals = Array.from(mealOptions)
        .filter(box => box.checked)
        .map(box => box.labels[0].textContent.split("—")[0].trim());

      let total = 0;
      serviceOptions.forEach(box => { if (box.checked) total += Number(box.dataset.price); });
      mealOptions.forEach(box => { if (box.checked) total += Number(box.dataset.price); });

      const params = new URLSearchParams({
        first: document.getElementById("studentFirst").value.trim(),
        last: document.getElementById("studentLast").value.trim(),
        dob: document.getElementById("studentDob").value.trim(),
        pFirst: document.getElementById("parentFirst").value.trim(),
        pLast: document.getElementById("parentLast").value.trim(),
        pPhone: document.getElementById("phone").value.trim(),
        pEmail: document.getElementById("parentEmail").value.trim(),
        pAddress: document.getElementById("parentAddress").value.trim(),
        services: selectedServices.join(","),
        meals: meals.join(","),
        total
      });

      event.preventDefault();
      window.location.href = "../estimate/estimate.html?" + params.toString();

    }, false);
  });
})();