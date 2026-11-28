(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reveal on scroll ----------------------------------------------
     Decorative only. The page has to stay readable if any part of this
     fails, so there are three independent paths to visible: the observer,
     a plain geometry check on scroll, and a hard timeout. */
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

    setTimeout(showAll, 2500);                  // nothing stays hidden past this
  }

  /* ---- mark whichever schedule is in view ----------------------------- */
  var links = [].slice.call(document.querySelectorAll('.top nav a[href^="#"]'));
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
      links.forEach(function (a) { a.classList.remove('on'); });
      if (best && map[best]) map[best].classList.add('on');
    }, { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---- count the figures band up once, when it first appears ---------- */
  var figs = document.querySelector('.figs');
  if (figs && !reduced && 'IntersectionObserver' in window) {
    var done = false;
    var so = new IntersectionObserver(function (entries) {
      if (done || !entries.some(function (e) { return e.isIntersecting; })) return;
      done = true; so.disconnect();
      figs.querySelectorAll('.v').forEach(function (el) {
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
    so.observe(figs);
  }
})();
