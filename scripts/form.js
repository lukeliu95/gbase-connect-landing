/*
 * gbase-connect-landing · form.js
 * REQ-C01~C03: client-side only contact form state machine (default -> inline error -> success).
 * No fetch/XHR is ever issued (NFR-06 / REQ-C02). Field names (companyName/contactName/email/
 * message) are kept semantic per REQ-C03 for a future real backend integration.
 *
 * a11y (alan-signoff): every <label> uses for/id, every input has an associated
 * aria-describedby error node, and invalid fields get aria-invalid="true" until fixed.
 */
(function (global) {
  'use strict';

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successEl = document.getElementById('contact-success');
    var fields = [
      { id: 'companyName', errorId: 'companyName-error', errorKey: 'form.errorCompany' },
      { id: 'contactName', errorId: 'contactName-error', errorKey: 'form.errorName' },
      { id: 'email', errorId: 'email-error', errorKey: 'form.errorEmail' }
    ];

    function setFieldValid(field) {
      var input = document.getElementById(field.id);
      var errorEl = document.getElementById(field.errorId);
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.classList.remove('is-visible');
    }

    function setFieldInvalid(field) {
      var input = document.getElementById(field.id);
      var errorEl = document.getElementById(field.errorId);
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.classList.add('is-visible');
    }

    function validate() {
      var firstInvalidInput = null;
      var allValid = true;
      fields.forEach(function (field) {
        var input = document.getElementById(field.id);
        var isEmpty = input.value.trim().length === 0;
        if (isEmpty) {
          allValid = false;
          setFieldInvalid(field);
          if (!firstInvalidInput) firstInvalidInput = input;
        } else {
          setFieldValid(field);
        }
      });
      return { allValid: allValid, firstInvalidInput: firstInvalidInput };
    }

    // Clear a field's error as soon as the user starts fixing it.
    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      input.addEventListener('input', function () {
        if (input.value.trim().length > 0) setFieldValid(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault(); // REQ-C02: never a real network submission.
      var result = validate();
      if (!result.allValid) {
        if (result.firstInvalidInput) result.firstInvalidInput.focus();
        return;
      }
      form.setAttribute('hidden', '');
      if (successEl) {
        successEl.removeAttribute('hidden');
        successEl.setAttribute('tabindex', '-1');
        successEl.focus();
      }
    });
  }

  global.GBC = global.GBC || {};
  global.GBC.form = { initContactForm: initContactForm };
})(window);
