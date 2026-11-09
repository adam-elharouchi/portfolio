(function () {
  var root = document.documentElement;

  /* ---- theme: dark by default, remembered per viewer ---- */
  var KEY = 'aeh-theme';
  try {
    var saved = localStorage.getItem(KEY);
    if (saved) root.setAttribute('data-theme', saved);
    else if (window.matchMedia('(prefers-color-scheme: light)').matches)
      root.setAttribute('data-theme', 'light');
  } catch (e) {}

  var btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  });

  /* ---- a nav click (or a shared #hash) opens the panel it points at ---- */
  function openTarget(id) {
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS' && !el.open) el.open = true;
    return el;
  }
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () { openTarget(a.getAttribute('href').slice(1)); });
  });
  if (location.hash) {
    var t = openTarget(location.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView(); }, 0);
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reveal on scroll ----
     Decorative only: the page must stay readable if any of it fails, so there are three
     independent paths to visible — the observer, a scroll handler, and a hard timeout. */
  var rv = [].slice.call(document.querySelectorAll('.rv'));
  function showAll() { rv.forEach(function (el) { el.classList.add('in'); }); }

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0 });                       // any pixel on screen is enough
    rv.forEach(function (el) { ro.observe(el); });

    // belt and braces: plain geometry check on scroll, in case the observer never fires
    var onScroll = function () {
      var vh = window.innerHeight, left = 0;
      rv.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add('in'); else left++;
      });
      if (!left) window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // and a hard stop: nothing stays hidden past this point, whatever went wrong
    setTimeout(showAll, 2500);
  }

  /* ---- highlight whichever section is in view ---- */
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var map = {};
  links.forEach(function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) map[el.id] = a;
  });
  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      var best = null, bv = 0;
      Object.keys(seen).forEach(function (id) { if (seen[id] > bv) { bv = seen[id]; best = id; } });
      links.forEach(function (a) { a.classList.remove('active'); });
      if (best && map[best]) map[best].classList.add('active');
    }, { rootMargin: '-70px 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---- count the stat strip up once, when it first appears ---- */
  var stats = document.querySelector('.stats');
  if (stats && !reduced && 'IntersectionObserver' in window) {
    var done = false;
    var so = new IntersectionObserver(function (entries) {
      if (done || !entries.some(function (e) { return e.isIntersecting; })) return;
      done = true; so.disconnect();
      stats.querySelectorAll('.v').forEach(function (el) {
        var raw = el.textContent.trim();
        var m = raw.match(/^\$?([\d,]+)(.*)$/);
        if (!m) return;
        var target = parseInt(m[1].replace(/,/g, ''), 10);
        if (!isFinite(target) || target === 0) return;
        var pre = raw.charAt(0) === '$' ? '$' : '', suf = m[2] || '';
        var t0 = performance.now(), dur = 900;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur);
          var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
          el.textContent = pre + v.toLocaleString() + suf;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.35 });
    so.observe(stats);
  }
})();
