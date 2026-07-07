/*
 * gbase-connect-landing · app.js
 * Boot sequence: apply the saved/default language, wire the footer language switcher, and
 * wire the contact form state machine. Smooth in-page scrolling (header/hero CTA ->
 * #gb-contact, hero secondary CTA -> #gb-flow) is done via plain anchor links + CSS
 * `scroll-behavior: smooth` / `scroll-margin-top` in main.css -- no JS scroll handler needed,
 * so the links keep working even if this script fails to load.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var initialLang = window.GBC.i18n.detectInitialLang();
    window.GBC.i18n.applyLang(initialLang);
    window.GBC.i18n.initLangSwitcher();
    window.GBC.form.initContactForm();
  });
})();
