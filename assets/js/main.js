// Phone menu: open and close the full-screen overlay.
(function () {
  var btn = document.querySelector('.menu-btn');
  var overlay = document.getElementById('menu-overlay');
  if (!btn || !overlay) return;
  function setOpen(open) {
    overlay.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) overlay.querySelector('a').focus(); else btn.focus();
  }
  btn.addEventListener('click', function () { setOpen(true); });
  overlay.querySelector('.overlay-close').addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) setOpen(false);
  });
})();

// Home: show the service cards when their section scrolls into view.
(function () {
  var section = document.querySelector('[data-reveal]');
  if (!section) return;
  function show() { section.classList.add('is-revealed'); }
  if (!('IntersectionObserver' in window)) { show(); return; }
  var obs = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) { show(); obs.disconnect(); }
  }, { threshold: 0.18 });
  obs.observe(section);
})();

// Email and WhatsApp: the HTML has the link and the text only in base64 (data-h, data-t),
// so bots that read the HTML do not find the address or the number. Put them back here.
(function () {
  document.querySelectorAll('[data-h]').forEach(function (a) {
    a.href = atob(a.getAttribute('data-h'));
    if (a.hasAttribute('data-blank')) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  document.querySelectorAll('[data-t]').forEach(function (el) {
    el.textContent = atob(el.getAttribute('data-t'));
  });
})();

// IT / EN: remember the language of the page the visitor reads, and the one they pick
// in the switch. The home page reads it (see baseof.html) and opens in that language.
(function () {
  function save(lang) { try { localStorage.setItem('vdb_lang', lang); } catch (e) {} }
  save(document.documentElement.getAttribute('data-lang'));
  document.querySelectorAll('.lang-btn[hreflang]').forEach(function (a) {
    a.addEventListener('click', function () { save(a.getAttribute('hreflang')); });
  });
})();
