/* Our Saviour Community Garden: small helper script (shared by all pages).
   You should not need to edit this file. */
(function () {
  // 1. Photo placeholders: if a photo file is missing, hide the broken image
  //    so the plant drawing underneath shows instead. (Each <img> also has
  //    its own onerror handler; this is a backup for images that failed
  //    before this script ran.)
  document.querySelectorAll('.photo img:not(.art)').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') {
      img.parentNode.classList.add('is-missing');
    }
  });

  // 2. Map: load the Google map only when the visitor taps "Show map".
  //    This keeps the page fast and avoids Google cookies until asked for.
  document.querySelectorAll('[data-map-src]').forEach(function (button) {
    button.addEventListener('click', function () {
      var box = button.closest('.map-box');
      var frame = document.createElement('iframe');
      frame.src = button.getAttribute('data-map-src');
      frame.title = button.getAttribute('data-map-title') || 'Map';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      box.innerHTML = '';
      box.classList.add('loaded');
      box.appendChild(frame);
      frame.focus();
    });
  });
})();
