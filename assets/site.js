(function () {
  var root = document.documentElement;
  var animate = root.classList.contains('js-anim');   // set by the inline head script

  /* =====================================================================
     1. Entrance motion
     Each group is staggered within its own parent, so the eleven finance
     rows cascade but the analytics table starts again at zero. Index is
     capped so a long table never leaves the last row waiting.

     Three independent paths end with everything visible: the observer, a
     geometry check on scroll, and a hard timeout. If any of them is the
     only one that fires, the page still reads correctly.
     ===================================================================== */
  var GROUPS = [
    ['.hero .kick, .hero h1 .ln, .hero .dek, .hero .cta, .hero .meta-links, .hero .port', 70],
    ['.figs div', 70],
    ['.shead', 0],
    ['.lede', 0],
    ['.cover > div:not(.panel) > p', 80],
    ['.quote', 0],
    ['.panel', 0],
    ['.plate, .strip, .sfoot, .aside', 0],
    ['.sched thead tr', 0],
    ['.sched tbody tr', 45],
    ['.foot', 0],
    ['.role', 70],
    ['.lead-list li', 45],
    ['footer .f-line, footer .f-sub, footer .cta, footer .meta-links, footer .colophon', 60]
  ];

  var anim = [];
  if (animate) {
    GROUPS.forEach(function (g) {
      var sel = g[0], step = g[1], lastParent = null, i = 0;
      [].slice.call(document.querySelectorAll(sel)).forEach(function (el) {
        if (el.parentNode !== lastParent) { lastParent = el.parentNode; i = 0; }
        el.classList.add('an');
        if (step) el.style.setProperty('--d', Math.min(i, 9) * step + 'ms');
        i++;
        anim.push(el);
      });
    });
  }

  function showAll() { anim.forEach(function (el) { el.classList.add('in'); }); }

  if (!animate) {
    /* nothing was hidden in the first place */
  } else if (!('IntersectionObserver' in window)) {
    showAll();
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    anim.forEach(function (el) { ro.observe(el); });

    var onScroll = function () {
      var vh = window.innerHeight, left = 0;
      anim.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add('in'); else left++;
      });
      if (!left) window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    requestAnimationFrame(onScroll);

    setTimeout(showAll, 3000);          // nothing stays hidden past this
  }

  /* =====================================================================
     2. A row and its footnote answer each other
     Hovering a schedule row lights the footnote that qualifies its number,
     which is the one piece of motion here that is information rather than
     decoration. Works on focus too, so the keyboard gets it as well.
     ===================================================================== */
  [].slice.call(document.querySelectorAll('.sched')).forEach(function (table) {
    var foot = table.parentNode.querySelector('.foot');
    if (!foot) return;
    var notes = {};
    [].slice.call(foot.querySelectorAll('p')).forEach(function (p) {
      var s = p.querySelector('sup');
      if (s) notes[s.textContent.trim()] = p;
    });
    [].slice.call(table.querySelectorAll('tbody tr')).forEach(function (tr) {
      var s = tr.querySelector('sup');
      if (!s) return;
      var note = notes[s.textContent.trim()];
      if (!note) return;
      var on = function () { note.classList.add('lit'); };
      var off = function () { note.classList.remove('lit'); };
      tr.addEventListener('mouseenter', on);
      tr.addEventListener('mouseleave', off);
      var a = tr.querySelector('a');
      if (a) { a.addEventListener('focus', on); a.addEventListener('blur', off); }
    });
  });

  /* =====================================================================
     3. Mark whichever section is in view
     ===================================================================== */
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

  /* =====================================================================
     4. Count the figures band up once, when it first appears
     ===================================================================== */
  var figs = document.querySelector('.figs');
  if (figs && animate && 'IntersectionObserver' in window) {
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
        var t0 = performance.now(), dur = 1000;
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
