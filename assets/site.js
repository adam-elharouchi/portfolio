/* The page renders complete without this file. Everything here is additive:
   one entrance, the footnote link, and the bar's active section. */
(function () {
  'use strict';

  var animate = document.documentElement.classList.contains('js-anim');

  /* ---- 1. one entrance ------------------------------------------------ */
  /* Each group staggers from its own start, capped so nothing waits long. */
  var GROUPS = [
    ['.hero .an', 0],
    ['.head, .sheet-top, .sched thead tr', 0],
    ['.sched tbody tr:not(.grp)', 35],
    ['.notes, .sheet-foot, .sw-tabs, .sw-body', 0],
    ['.plate, .prose, .spec, .shots, .port', 60],
    ['.role', 60],
    ['.lead-list li', 35]
  ];

  function reveal(el) { el.classList.add('in'); }

  function showAll() {
    document.querySelectorAll('.an, .sched tbody tr').forEach(reveal);
  }

  if (!animate || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    GROUPS.forEach(function (g) {
      var sel = g[0], step = g[1], i = 0, lastParent = null;
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.parentNode !== lastParent) { i = 0; lastParent = el.parentNode; }
        if (step) el.style.setProperty('--d', Math.min(i, 9) * step + 'ms');
        i++;
        if (!el.classList.contains('an') && !el.matches('tr')) el.classList.add('an');
      });
    });

    var watched = document.querySelectorAll('.an, .sched tbody tr:not(.grp)');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

    watched.forEach(function (el) {
      /* Anything already on screen at load, or above it, shows at once. */
      if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
      else io.observe(el);
    });

    /* Last resort: if anything is still hidden after three seconds, show it. */
    setTimeout(showAll, 3000);
  }

  /* ---- 2. a row lights its own footnote ------------------------------- */
  document.querySelectorAll('.sched tbody tr:not(.grp)').forEach(function (row) {
    var sup = row.querySelector('sup');
    if (!sup) return;
    var note = document.getElementById('n' + sup.textContent.trim());
    if (!note) return;
    var on = function () { note.classList.add('lit'); };
    var off = function () { note.classList.remove('lit'); };
    row.addEventListener('mouseenter', on);
    row.addEventListener('mouseleave', off);
    row.addEventListener('focusin', on);
    row.addEventListener('focusout', off);
  });

  /* ---- 3. the bar marks the section you are in ------------------------ */
  var links = {}, targets = [];
  document.querySelectorAll('.bar nav a').forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var t = document.getElementById(id);
    if (!t) return;
    links[id] = a;
    targets.push(t);
  });

  if (targets.length && 'IntersectionObserver' in window) {
    var seen = {};
    var nav = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      var current = null;
      targets.forEach(function (t) { if (seen[t.id]) current = current || t.id; });
      Object.keys(links).forEach(function (id) {
        links[id].classList.toggle('on', id === current);
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    targets.forEach(function (t) { nav.observe(t); });
  }
})();
