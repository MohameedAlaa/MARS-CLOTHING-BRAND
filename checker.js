/* ==========================================================================
   MARS — CLIENT-SIDE FORM VALIDATION (checker.js)
   Front-end showcase validation only (no backend authentication).
   Supports both signin.html and createNEW.html safely.
   ========================================================================== */

(function (global) {
  function setFieldState(inputEl, errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message || '';
    }
    if (inputEl) {
      inputEl.classList.toggle('invalid', Boolean(message));
      inputEl.classList.toggle('valid', !message && inputEl.value.trim().length > 0);
    }
  }

  function validateEmailFormat(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function handleSignInSubmit(event) {
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('pswd1');
    const emailErr = document.getElementById('emailError');
    const passErr = document.getElementById('message1');
    const statusBox = document.getElementById('auth-status-box');

    let valid = true;

    const emailVal = (emailInput?.value || '').trim();
    if (!emailVal || !validateEmailFormat(emailVal)) {
      setFieldState(emailInput, emailErr, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldState(emailInput, emailErr, '');
    }

    const passVal = passInput?.value || '';
    if (passVal.length < 8) {
      setFieldState(passInput, passErr, 'Password must be at least 8 characters.');
      valid = false;
    } else {
      setFieldState(passInput, passErr, '');
    }

    if (valid && statusBox) {
      statusBox.textContent = `Client-side validation passed for ${emailVal}. This is a static front-end demo UI — no credentials are transmitted or stored on a server.`;
      statusBox.classList.add('visible');
    } else if (statusBox) {
      statusBox.classList.remove('visible');
    }

    return false;
  }

  function handleCreateAccountSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('fname');
    const emailInput = document.getElementById('email');
    const pw1Input = document.getElementById('pw1');
    const pw2Input = document.getElementById('pw2');

    const nameErr = document.getElementById('blankMsg');
    const emailErr = document.getElementById('emailError');
    const pw1Err = document.getElementById('message1');
    const pw2Err = document.getElementById('confirmPasswordError');
    const statusBox = document.getElementById('auth-status-box');

    let valid = true;

    const nameVal = (nameInput?.value || '').trim();
    if (nameVal.length < 2) {
      setFieldState(nameInput, nameErr, 'Enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setFieldState(nameInput, nameErr, '');
    }

    const emailVal = (emailInput?.value || '').trim();
    if (!emailVal || !validateEmailFormat(emailVal)) {
      setFieldState(emailInput, emailErr, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldState(emailInput, emailErr, '');
    }

    const pw1Val = pw1Input?.value || '';
    if (pw1Val.length < 8) {
      setFieldState(pw1Input, pw1Err, 'Password must be at least 8 characters.');
      valid = false;
    } else if (pw1Val.length > 32) {
      setFieldState(pw1Input, pw1Err, 'Password must not exceed 32 characters.');
      valid = false;
    } else {
      setFieldState(pw1Input, pw1Err, '');
    }

    const pw2Val = pw2Input?.value || '';
    if (!pw2Val || pw1Val !== pw2Val) {
      setFieldState(pw2Input, pw2Err, 'Passwords do not match.');
      valid = false;
    } else {
      setFieldState(pw2Input, pw2Err, '');
    }

    if (valid && statusBox) {
      statusBox.textContent = `Client-side validation passed for ${nameVal} (${emailVal}). This registration form is a front-end showcase only — no account is persisted to a backend database.`;
      statusBox.classList.add('visible');
    } else if (statusBox) {
      statusBox.classList.remove('visible');
    }

    return false;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('signin-demo-form');
    if (signInForm) {
      signInForm.addEventListener('submit', handleSignInSubmit);
    }

    const createForm = document.getElementById('create-demo-form');
    if (createForm) {
      createForm.addEventListener('submit', handleCreateAccountSubmit);
    }
  });

  // Backwards-compatible global helper
  global.validateForm = function () {
    return false;
  };
})(window);
