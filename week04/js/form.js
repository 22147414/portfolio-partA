// =========================================
// Week 4 - JavaScript & DOM (page4.html)
// All JavaScript for the registration form lives in this file.
// =========================================

// ---------- Task 1: Annual Membership Cost Display ----------
const tierRadios = document.querySelectorAll('input[name="tier"]');
const annualCostMessage = document.getElementById('annual-cost-message');

function updateAnnualCost() {
  const selected = document.querySelector('input[name="tier"]:checked');
  if (!selected) {
    return;
  }

  // Read the monthly price from the data-monthly attribute and work out the yearly cost
  const monthly = Number(selected.dataset.monthly);
  const annual = monthly * 12;

  if (annual === 0) {
    annualCostMessage.textContent = 'Annual cost: $0 per year (Community Tier is free).';
  } else {
    annualCostMessage.textContent = 'Annual cost: $' + annual + ' per year ($' + monthly + '/mo x 12 months).';
  }
}

tierRadios.forEach(function (radio) {
  radio.addEventListener('change', updateAnnualCost);
});

updateAnnualCost();

// ---------- Task 2: Show / Hide Password Toggle ----------
const passwordInput = document.getElementById('password');
const showPasswordCheckbox = document.getElementById('show-password-checkbox');

showPasswordCheckbox.addEventListener('change', function () {
  if (showPasswordCheckbox.checked) {
    passwordInput.type = 'text';
  } else {
    passwordInput.type = 'password';
  }
});

// ---------- Task 3: Textarea Character Counter ----------
const commentsBox = document.getElementById('comments');

// Create the counter element and place it right below the textarea
const charCounter = document.createElement('small');
charCounter.id = 'char-counter';
charCounter.className = 'hint';
charCounter.textContent = '0 characters';
commentsBox.insertAdjacentElement('afterend', charCounter);

commentsBox.addEventListener('input', function () {
  const count = commentsBox.value.length;
  if (count === 1) {
    charCounter.textContent = '1 character';
  } else {
    charCounter.textContent = count + ' characters';
  }
});

// ---------- Task 4: In-Page Error Validation Before Submit ----------
const form = document.getElementById('registration-form');
const errorContainer = document.getElementById('error-container');

const fullNameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const usernameInput = document.getElementById('username');
const termsCheckbox = document.getElementById('terms');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Clear a field's custom error as soon as the user edits it
[fullNameInput, emailInput, usernameInput, passwordInput, termsCheckbox].forEach(function (field) {
  field.addEventListener('input', function () {
    field.setCustomValidity('');
  });
  field.addEventListener('change', function () {
    field.setCustomValidity('');
  });
});

function handleFormSubmit(event) {
  const errors = [];

  // Reset any errors from a previous attempt
  [fullNameInput, emailInput, usernameInput, passwordInput, termsCheckbox].forEach(function (field) {
    field.setCustomValidity('');
  });

  // 1. Full Legal Name: at least 2 characters
  if (fullNameInput.value.trim().length < 2) {
    const message = 'Full Legal Name must be at least 2 characters.';
    fullNameInput.setCustomValidity(message);
    errors.push(message);
  }

  // 2. Primary Email Address: must look like user@domain.com
  if (!emailPattern.test(emailInput.value.trim())) {
    const message = 'Primary Email Address must be a valid email (e.g. user@domain.com).';
    emailInput.setCustomValidity(message);
    errors.push(message);
  }

  // 3. Preferred Username: between 4 and 20 characters
  const usernameLength = usernameInput.value.trim().length;
  if (usernameLength < 4 || usernameLength > 20) {
    const message = 'Preferred Username must be between 4 and 20 characters.';
    usernameInput.setCustomValidity(message);
    errors.push(message);
  }

  // 4. Account Password: at least 8 characters
  if (passwordInput.value.length < 8) {
    const message = 'Account Password must be at least 8 characters.';
    passwordInput.setCustomValidity(message);
    errors.push(message);
  }

  // 5. Terms Agreement: must be ticked
  if (!termsCheckbox.checked) {
    const message = 'You must agree to the Terms of Service and Privacy Policy.';
    termsCheckbox.setCustomValidity(message);
    errors.push(message);
  }

  if (errors.length > 0) {
    // Stop the form from being sent
    event.preventDefault();

    // Build the bulleted list of errors
    errorContainer.innerHTML = '';

    const heading = document.createElement('p');
    heading.textContent = 'Please fix the following before submitting:';
    errorContainer.appendChild(heading);

    const list = document.createElement('ul');
    errors.forEach(function (message) {
      const item = document.createElement('li');
      item.textContent = message;
      list.appendChild(item);
    });
    errorContainer.appendChild(list);

    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    // No errors: clear the box and let the form submit
    errorContainer.innerHTML = '';
  }
}

form.addEventListener('submit', handleFormSubmit);