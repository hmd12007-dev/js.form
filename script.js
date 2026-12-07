/**
 * Interactive Form Validation & UX Handler
 */
document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const form = document.getElementById('signupForm');
  const fullnameInput = document.getElementById('fullname');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const roleSelect = document.getElementById('role');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const bioTextarea = document.getElementById('bio');
  const termsCheckbox = document.getElementById('terms');
  
  const charCounter = document.getElementById('charCounter');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const strengthContainer = document.getElementById('strengthContainer');
  const strengthText = document.getElementById('strengthText');
  const submitBtn = document.getElementById('submitBtn');
  const resetBtn = document.getElementById('resetBtn');

  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const submissionSummary = document.getElementById('submissionSummary');

  // Key for local draft storage
  const STORAGE_KEY = 'form_draft_data';

  /* ==========================================================================
     Validation Helper Functions
     ========================================================================== */

  // Display error message and set error styling
  function setError(inputElement, message) {
    const group = inputElement.closest('.form-group');
    const errorEl = group.querySelector('.error-text');
    group.classList.remove('is-valid');
    group.classList.add('has-error');
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  // Clear error message and mark field valid
  function setSuccess(inputElement) {
    const group = inputElement.closest('.form-group');
    const errorEl = group.querySelector('.error-text');
    group.classList.remove('has-error');
    group.classList.add('is-valid');
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  // Clear all states
  function clearStatus(inputElement) {
    const group = inputElement.closest('.form-group');
    const errorEl = group.querySelector('.error-text');
    group.classList.remove('has-error', 'is-valid');
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  /* ==========================================================================
     Field Validators
     ========================================================================== */

  function validateFullName() {
    const val = fullnameInput.value.trim();
    if (!val) {
      setError(fullnameInput, 'Full name is required.');
      return false;
    }
    if (val.length < 3) {
      setError(fullnameInput, 'Name must be at least 3 characters long.');
      return false;
    }
    // Check for letters, spaces, hyphens, and apostrophes only
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    if (!nameRegex.test(val)) {
      setError(fullnameInput, 'Name contains invalid characters.');
      return false;
    }
    setSuccess(fullnameInput);
    return true;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) {
      setError(emailInput, 'Email address is required.');
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(val)) {
      setError(emailInput, 'Please enter a valid email address.');
      return false;
    }
    setSuccess(emailInput);
    return true;
  }

  function validatePhone() {
    const val = phoneInput.value.trim();
    // Phone is optional, but if provided, must be standard formatted phone
    if (!val) {
      clearStatus(phoneInput);
      return true;
    }
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(val)) {
      setError(phoneInput, 'Please enter a valid phone number (e.g., +1 555-123-4567).');
      return false;
    }
    setSuccess(phoneInput);
    return true;
  }

  function validateRole() {
    if (!roleSelect.value) {
      setError(roleSelect, 'Please select an account type.');
      return false;
    }
    setSuccess(roleSelect);
    return true;
  }

  function calculatePasswordStrength(password) {
    let score = 0;
    if (!password) return 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }

  function updatePasswordStrengthUI(score) {
    strengthContainer.className = 'strength-meter-container';
    
    if (score === 0) {
      strengthText.textContent = 'Strength: None';
      return;
    }

    strengthContainer.classList.add(`strength-${score}`);
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    strengthText.textContent = `Strength: ${labels[score - 1]}`;
  }

  function validatePassword() {
    const val = passwordInput.value;
    const strengthScore = calculatePasswordStrength(val);
    updatePasswordStrengthUI(strengthScore);

    if (!val) {
      setError(passwordInput, 'Password is required.');
      return false;
    }
    if (val.length < 8) {
      setError(passwordInput, 'Password must be at least 8 characters long.');
      return false;
    }
    if (strengthScore < 2) {
      setError(passwordInput, 'Password is too weak. Combine letters, numbers, and symbols.');
      return false;
    }

    setSuccess(passwordInput);

    // If confirm password is filled, re-validate confirmation match
    if (confirmPasswordInput.value) {
      validateConfirmPassword();
    }

    return true;
  }

  function validateConfirmPassword() {
    const val = confirmPasswordInput.value;
    const passwordVal = passwordInput.value;

    if (!val) {
      setError(confirmPasswordInput, 'Please confirm your password.');
      return false;
    }
    if (val !== passwordVal) {
      setError(confirmPasswordInput, 'Passwords do not match.');
      return false;
    }
    setSuccess(confirmPasswordInput);
    return true;
  }

  function validateTerms() {
    if (!termsCheckbox.checked) {
      setError(termsCheckbox, 'You must agree to the terms to proceed.');
      return false;
    }
    setSuccess(termsCheckbox);
    return true;
  }

  /* ==========================================================================
     Real-time Event Listeners
     ========================================================================== */

  // Realtime blur / input events
  fullnameInput.addEventListener('blur', validateFullName);
  fullnameInput.addEventListener('input', () => {
    if (fullnameInput.closest('.form-group').classList.contains('has-error')) {
      validateFullName();
    }
    saveDraft();
  });

  emailInput.addEventListener('blur', validateEmail);
  emailInput.addEventListener('input', () => {
    if (emailInput.closest('.form-group').classList.contains('has-error')) {
      validateEmail();
    }
    saveDraft();
  });

  phoneInput.addEventListener('blur', validatePhone);
  phoneInput.addEventListener('input', () => {
    if (phoneInput.closest('.form-group').classList.contains('has-error')) {
      validatePhone();
    }
    saveDraft();
  });

  roleSelect.addEventListener('change', () => {
    validateRole();
    saveDraft();
  });

  passwordInput.addEventListener('input', validatePassword);
  confirmPasswordInput.addEventListener('input', validateConfirmPassword);
  termsCheckbox.addEventListener('change', validateTerms);

  // Bio character counter
  bioTextarea.addEventListener('input', () => {
    const currentLength = bioTextarea.value.length;
    charCounter.textContent = `${currentLength} / 200`;
    saveDraft();
  });

  // Password visibility toggle
  togglePasswordBtn.addEventListener('click', () => {
    const currentType = passwordInput.getAttribute('type');
    const isPassword = currentType === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    
    // Toggle SVG icon display
    togglePasswordBtn.innerHTML = isPassword
      ? `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
          <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>`
      : `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>`;
  });

  /* ==========================================================================
     Draft Auto-Saving (LocalStorage)
     ========================================================================== */

  function saveDraft() {
    const draft = {
      fullname: fullnameInput.value,
      email: emailInput.value,
      phone: phoneInput.value,
      role: roleSelect.value,
      bio: bioTextarea.value
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.fullname) fullnameInput.value = data.fullname;
      if (data.email) emailInput.value = data.email;
      if (data.phone) phoneInput.value = data.phone;
      if (data.role) roleSelect.value = data.role;
      if (data.bio) {
        bioTextarea.value = data.bio;
        charCounter.textContent = `${data.bio.length} / 200`;
      }
    } catch (e) {
      console.warn('Could not restore draft:', e);
    }
  }

  function clearDraft() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Error clearing draft:', e);
    }
  }

  // Restore any previous draft on initial load
  restoreDraft();

  /* ==========================================================================
     Form Reset
     ========================================================================== */

  resetBtn.addEventListener('click', () => {
    form.reset();
    charCounter.textContent = '0 / 200';
    updatePasswordStrengthUI(0);

    const groups = form.querySelectorAll('.form-group');
    groups.forEach(group => {
      group.classList.remove('has-error', 'is-valid');
      const errorEl = group.querySelector('.error-text');
      if (errorEl) errorEl.textContent = '';
    });

    clearDraft();
  });

  /* ==========================================================================
     Form Submission
     ========================================================================== */

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isRoleValid = validateRole();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    const isFormValid = isNameValid && 
                        isEmailValid && 
                        isPhoneValid && 
                        isRoleValid && 
                        isPasswordValid && 
                        isConfirmValid && 
                        isTermsValid;

    if (!isFormValid) {
      // Trigger a subtle shake effect on form card
      const formCard = document.querySelector('.form-container');
      formCard.classList.remove('shake');
      void formCard.offsetWidth; // Force re-flow to restart animation
      formCard.classList.add('shake');

      // Focus first erroneous input
      const firstInvalid = form.querySelector('.form-group.has-error input, .form-group.has-error select');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // Indicate loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate network latency / API request
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      // Populate summary in modal
      submissionSummary.innerHTML = `
        <div class="summary-row">
          <span class="summary-label">Name:</span>
          <span class="summary-value">${escapeHtml(fullnameInput.value)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Email:</span>
          <span class="summary-value">${escapeHtml(emailInput.value)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Phone:</span>
          <span class="summary-value">${escapeHtml(phoneInput.value || 'Not provided')}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Account Type:</span>
          <span class="summary-value">${escapeHtml(roleSelect.options[roleSelect.selectedIndex].text)}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Bio:</span>
          <span class="summary-value">${escapeHtml(bioTextarea.value || 'None')}</span>
        </div>
      `;

      // Display success modal
      successModal.classList.add('active');
      clearDraft();
    }, 900);
  });

  /* ==========================================================================
     Modal Handling
     ========================================================================== */

  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    form.reset();
    charCounter.textContent = '0 / 200';
    updatePasswordStrengthUI(0);
    const groups = form.querySelectorAll('.form-group');
    groups.forEach(group => group.classList.remove('is-valid', 'has-error'));
  });

  // Close modal when clicking outside of modal card
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeModalBtn.click();
    }
  });

  // Escape HTML helper to prevent XSS in summary rendering
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
});
