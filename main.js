(function () {
  var toggle = document.getElementById('mob-toggle');
  var drawer = document.getElementById('mob-drawer');
  var overlay = document.getElementById('mob-overlay');
  var closeBtn = document.getElementById('drawer-close');
  if (!toggle || !drawer || !overlay) { return; }
  function openMenu() {
    drawer.classList.add('is-open');
    overlay.classList.add('visible');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeMenu() {
    drawer.classList.remove('is-open');
    overlay.classList.remove('visible');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    document.documentElement.style.overflow = '';
  }
  toggle.addEventListener('click', function () {
    if (toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); } else { openMenu(); }
  });
  if (closeBtn) { closeBtn.addEventListener('click', closeMenu); }
  overlay.addEventListener('click', closeMenu);
  drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) { closeMenu(); } });
})();
