/* O'GYM – chování stránky */
(function () {
  var doc = document.documentElement;
  var lang = (doc.lang || 'cs').slice(0, 2);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- hlavička a menu ---------- */
  var header = $('.site-header');
  function onScrollHeader() { if (header) header.classList.toggle('is-scrolled', scrollY > 30); }
  onScrollHeader();
  addEventListener('scroll', onScrollHeader, { passive: true });

  var toggle = $('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = !document.body.classList.contains('menu-open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    $$('.nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggle.click();
    });
  }

  /* ---------- odhalování při scrollu ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal, .tube-band').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal, .tube-band').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- ceník z assets/js/cenik.js ---------- */
  var priceList = $('[data-cenik]');
  var C = window.OGYM_CENIK;
  if (priceList && C) {
    var tx = C.texty[lang] || C.texty.cs;
    var sep = lang === 'en' ? ',' : lang === 'de' ? '.' : ' ';
    var money = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) + ' ' + tx.mena; };
    var txt = function (o) { return o ? (o[lang] || o.cs || '') : ''; };
    priceList.innerHTML = '';
    C.polozky.forEach(function (p) {
      var el = document.createElement('article');
      el.className = 'price' + (p.doporuceno ? ' is-featured' : '');
      var h = '';
      if (p.doporuceno) h += '<span class="flag">' + tx.doporuceno + '</span>';
      h += '<h3></h3><p class="desc"></p><div class="amount"><strong></strong>';
      if (p.mesicu > 1) h += '<em class="per-month"></em>';
      if (p.zvyhodnena != null) h += '<small></small>';
      h += '</div>';
      el.innerHTML = h;
      el.querySelector('h3').textContent = txt(p.nazev);
      el.querySelector('.desc').textContent = txt(p.popis);
      el.querySelector('strong').textContent = money(p.zakladni);
      if (p.mesicu > 1) el.querySelector('.per-month').textContent = '≈ ' + money(Math.round(p.zakladni / p.mesicu / 10) * 10) + ' ' + (tx.zaMesic || '');
      if (p.zvyhodnena != null) el.querySelector('small').textContent = tx.zvyhodnena + ': ' + money(p.zvyhodnena);
      priceList.appendChild(el);
    });
    var note = $('[data-cenik-note]');
    if (note) note.textContent = tx.poznamka;
  }

  /* ---------- galerie: šipky, průběh, lightbox ---------- */
  var track = $('.g-track');
  if (track) {
    var bar = $('.g-progress span');
    var step = function () { var it = $('.g-item', track); return it ? it.getBoundingClientRect().width + 16 : 400; };
    $$('[data-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        track.scrollBy({ left: (b.getAttribute('data-g') === 'next' ? 1 : -1) * step(), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    var prog = function () {
      var max = track.scrollWidth - track.clientWidth;
      if (bar) bar.style.width = (max > 0 ? (track.scrollLeft / max) * 100 : 100) + '%';
      // šipky po stranách: na začátku/konci galerie se skryjí
      $$('[data-g]').forEach(function (b) {
        b.disabled = b.getAttribute('data-g') === 'next' ? track.scrollLeft >= max - 4 : track.scrollLeft <= 4;
      });
    };
    track.addEventListener('scroll', prog, { passive: true }); addEventListener('resize', prog); addEventListener('load', prog); prog();

    // lightbox
    var items = $$('.g-item', track);
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<img alt=""><button class="lb-close" aria-label="×">×</button>' +
      '<button class="lb-prev" aria-label="‹"><i class="chev"></i></button>' +
      '<button class="lb-next" aria-label="›"><i class="chev right"></i></button>';
    document.body.appendChild(lb);
    var lbImg = $('img', lb), cur = 0, last = null;
    var show = function (i) {
      cur = (i + items.length) % items.length;
      var im = $('img', items[cur]);
      lbImg.src = items[cur].getAttribute('data-full');
      lbImg.alt = im ? im.alt : '';
    };
    var close = function () { lb.classList.remove('is-open'); if (last) last.focus(); };
    items.forEach(function (it, i) {
      it.addEventListener('click', function () { last = it; show(i); lb.classList.add('is-open'); $('.lb-close', lb).focus(); });
    });
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', function () { show(cur - 1); });
    $('.lb-next', lb).addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  /* ---------- videa: načíst s předstihem, přehrávat jen když jsou vidět ----------
   * Video se začne stahovat ~1 obrazovku předem a s ním i to následující,
   * takže při doscrollování už hraje. Mimo obrazovku se pozastaví.
   */
  var vids = $$('video[data-src]');
  if (vids.length && 'IntersectionObserver' in window) {
    var loadVid = function (v) {
      if (v && !v.getAttribute('src')) { v.preload = 'auto'; v.src = v.getAttribute('data-src'); }
    };
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = vids.indexOf(en.target);
        loadVid(vids[i]); loadVid(vids[i + 1]);
        near.unobserve(en.target);
      });
    }, { rootMargin: '900px 0px' });
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          loadVid(v); loadVid(vids[vids.indexOf(v) + 1]);
          if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else if (!v.paused) v.pause();
      });
    }, { threshold: .35 });
    vids.forEach(function (v) { near.observe(v); vio.observe(v); });
  }

  /* ---------- 3D prohlídka: načte se až po kliknutí ---------- */
  var tour = $('[data-tour]');
  if (tour) {
    var startBtn = $('[data-tour-start]', tour);
    if (startBtn) startBtn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = tour.getAttribute('data-tour');
      f.title = startBtn.getAttribute('data-title') || '3D';
      f.allow = 'fullscreen';
      f.setAttribute('allowfullscreen', '');   // starší Safari
      $('.tour-stage', tour).appendChild(f);
      tour.classList.add('is-loaded');
      f.focus();
    });
  }

  /* ---------- aktivní položka menu ---------- */
  var sections = $$('main [data-rail]');
  var navLinks = $$('.nav a[href^="#"]');

  /* ---------- pravý scroller (pravítko) ----------
   * Pravítko je dlouhé jako celá stránka (1 dílek = 1 %) a jede s ní.
   * Červený jezdec putuje shora dolů, čísla se přetáčejí jako počítadlo
   * a dílky u jezdce se při rychlém scrollu natáhnou (podle rychlosti).
   */
  var rail = $('.rail'), railTrack, ticks = [], labels = [], head, digits = [], hover, hoverTxt, band;
  var progTop = $('.progress-top');
  var PAD = 86;                     // okraj nahoře/dole, kam jezdec nedojede
  var docH = 1, shown = 0, vel = 0, looping = false, dragging = false;

  function maxScroll() { return Math.max(1, doc.scrollHeight - innerHeight); }
  function progress() { return Math.max(0, Math.min(1, scrollY / maxScroll())); }
  function headY(p) { return PAD + p * (innerHeight - PAD * 2); }
  function trackY(p) { return headY(p) - p * docH; }
  function jump(p, smooth) { scrollTo({ top: p * maxScroll(), behavior: smooth && !reduce ? 'smooth' : 'instant' }); }

  function buildRail() {
    if (!rail) return;
    document.body.classList.add('has-rail'); doc.classList.add('has-rail');
    rail.innerHTML = '<div class="rail-track"><div class="rail-band"></div></div>' +
      '<div class="rail-hover"><span></span></div>' +
      '<div class="rail-head"><span class="rail-pct"><i></i><i></i><i></i><b>%</b></span></div>';
    railTrack = $('.rail-track', rail); head = $('.rail-head', rail); band = $('.rail-band', rail);
    hover = $('.rail-hover', rail); hoverTxt = $('span', hover);
    $$('.rail-pct i', rail).forEach(function (col) {
      col.innerHTML = '<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>';
      digits.push(col);
    });
    for (var i = 0; i <= 100; i++) {
      var t = document.createElement('span');
      t.className = 'rail-tick' + (i % 10 === 0 ? ' major' : i % 5 === 0 ? ' mid' : '');
      railTrack.appendChild(t); ticks.push(t);
      if (i % 10 === 0) {
        var n = document.createElement('span');
        n.className = 'rail-num'; n.textContent = i;
        railTrack.appendChild(n); t.num = n;
      }
    }
    sections.forEach(function (s) {
      var lab = document.createElement('span');
      lab.className = 'rail-label';
      lab.textContent = s.getAttribute('data-rail');
      lab.addEventListener('click', function (e) { e.stopPropagation(); s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
      railTrack.appendChild(lab);
      labels.push({ el: lab, sec: s });
    });
    rail.setAttribute('role', 'scrollbar');
    rail.setAttribute('aria-orientation', 'vertical');
    rail.setAttribute('aria-valuemin', '0');
    rail.setAttribute('aria-valuemax', '100');
    rail.setAttribute('aria-controls', 'obsah');
    layoutRail();

    // najetí myší: čárka a procento pod kurzorem
    var pAt = function (y) { return Math.max(0, Math.min(1, (y - trackY(shown)) / docH)); };
    rail.addEventListener('pointermove', function (e) {
      if (dragging) return;
      var p = pAt(e.clientY);
      hover.style.transform = 'translate3d(0,' + (trackY(shown) + p * docH).toFixed(1) + 'px,0)';
      var name = '';
      labels.forEach(function (l) { if (l.p <= p + .001) name = l.el.textContent; });
      hoverTxt.textContent = Math.round(p * 100) + '% · ' + name;
      rail.classList.add('is-hover');
    });
    rail.addEventListener('pointerleave', function () { rail.classList.remove('is-hover'); });

    // klik = skok na dílek pod kurzorem, tažení = posun jako posuvník
    var downY = 0, startP = 0, moved = false;
    rail.addEventListener('pointerdown', function (e) {
      if (e.target.classList.contains('rail-label')) return;
      dragging = true; moved = false; downY = e.clientY; startP = progress();
      rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      if (!moved && Math.abs(e.clientY - downY) < 4) return;
      moved = true; rail.classList.add('is-drag'); rail.classList.remove('is-hover');
      jump(Math.max(0, Math.min(1, startP + (e.clientY - downY) / (innerHeight - PAD * 2))), false);
    });
    var end = function (e) {
      if (!dragging) return;
      dragging = false; rail.classList.remove('is-drag');
      if (!moved && e.type === 'pointerup') jump(pAt(e.clientY), true);
    };
    rail.addEventListener('pointerup', end); rail.addEventListener('pointercancel', end);
  }

  // rozmístění dílků, čísel a názvů sekcí podle výšky stránky
  function layoutRail() {
    if (!railTrack) return;
    docH = doc.scrollHeight;
    var m = maxScroll(), gap = docH / 100;
    railTrack.style.height = docH + 'px';
    ticks.forEach(function (t, i) {
      t.style.top = (i * gap) + 'px';
      if (t.num) t.num.style.top = (i * gap) + 'px';
    });
    labels.forEach(function (l) {
      l.p = Math.min(1, l.sec.offsetTop / m);
      l.el.style.top = (l.p * docH + 10) + 'px';
    });
  }

  function frame() {
    looping = false;
    var p = progress();
    if (progTop) progTop.style.transform = 'scaleX(' + p + ')';

    // aktivní sekce
    var line = scrollY + innerHeight * .4, active = null, ai = -1;
    sections.forEach(function (s, i) { if (s.offsetTop <= line) { active = s; ai = i; } });
    navLinks.forEach(function (a) { a.classList.toggle('is-active', !!active && a.getAttribute('href') === '#' + active.id); });

    if (railTrack) {
      // jezdec dojíždí za stránkou s mírným zpožděním (setrvačnost)
      var prev = shown;
      shown += (p - shown) * (reduce || dragging ? 1 : .16);
      if (Math.abs(p - shown) < .00005) shown = p;
      var dv = (shown - prev) * docH;                    // px za snímek
      vel += (dv - vel) * .25;
      if (Math.abs(vel) < .05) vel = 0;

      var ty = trackY(shown), hy = headY(shown);
      railTrack.style.transform = 'translate3d(0,' + ty.toFixed(1) + 'px,0)';
      head.style.transform = 'translate3d(0,' + hy.toFixed(1) + 'px,0)';

      // dílky u jezdce se natáhnou – víc, čím rychleji se scrolluje
      var amp = .45 + Math.min(1.6, Math.abs(vel) / 22), reach = 110 + Math.min(160, Math.abs(vel) * 3);
      var gap = docH / 100;
      for (var i = 0; i < ticks.length; i++) {
        var d = i * gap + ty - hy;
        var s = 1 + amp * Math.exp(-(d * d) / (reach * reach));
        ticks[i].style.transform = 'scaleX(' + s.toFixed(3) + ')';
        if (ticks[i].num) ticks[i].num.style.opacity = Math.abs(d) < 16 ? 0 : '';   // číslo pod ukazatelem procent skrýt
      }

      // počítadlo procent (válečky číslic)
      var v = Math.round(shown * 100), str = ('00' + v).slice(-3);
      for (var k = 0; k < 3; k++) {
        digits[k].style.transform = 'translateY(' + (-str.charCodeAt(k) + 48) + 'em)';
        digits[k].style.opacity = (k < 2 && str.slice(0, k + 1) === '00'.slice(0, k + 1)) ? 0 : 1;
      }
      rail.setAttribute('aria-valuenow', Math.round(p * 100));

      // zvýrazněný úsek aktivní sekce
      labels.forEach(function (l, i) { l.el.classList.toggle('is-active', i === ai); });
      if (ai >= 0) {
        var a0 = labels[ai].p, a1 = ai + 1 < labels.length ? labels[ai + 1].p : 1;
        band.style.top = (a0 * docH) + 'px';
        band.style.height = Math.max(0, (a1 - a0) * docH) + 'px';
      }
      if (shown !== p || vel !== 0) req();
    }
    neonFrame();
  }
  function req() { if (!looping) { looping = true; requestAnimationFrame(frame); } }

  /* ---------- neony po stranách (jako světla ve fitku) ----------
   * Kruhy = kruhová světla v posilovně, lomené čáry = stropní LED,
   * ovál = podsvícená zrcadla. Při scrollu se lehce posouvají (paralaxa).
   */
  var NEONY = [
    { sec: 'o-nas',     tvar: 'kruhy',  strana: 'right', top: '20%', rychlost: .18 },
    { sec: 'zony',      tvar: 'lomena', strana: 'left',  top: '4%',  rychlost: .1 },
    { sec: 'prohlidka', tvar: 'oval',   strana: 'left',  top: '18%', rychlost: .14 },
    { sec: 'cenik',     tvar: 'lomena', strana: 'right', top: '10%', topMobil: '30%', rychlost: -.1, barva: 'red' },
    { sec: 'kontakt',   tvar: 'oval',   strana: 'right', top: '6%',  rychlost: -.12 }
  ];
  var SVG = {
    kruhy: '<svg viewBox="-160 -160 320 320"><circle r="150"/><circle r="124"/><circle r="98"/></svg>',
    lomena: '<svg viewBox="0 0 220 520"><polyline points="200,10 30,150 170,260"/><polyline points="190,300 20,420 120,510" class="acc"/></svg>',
    oval: '<svg viewBox="0 0 220 360"><ellipse cx="110" cy="180" rx="96" ry="166"/></svg>'
  };
  var neons = [];
  if (!document.body.classList.contains('legal')) NEONY.forEach(function (n, i) {
    var s = document.getElementById(n.sec);
    if (!s) return;
    var el = document.createElement('div');
    el.className = 'side-neon sn-' + n.tvar + ' sn-' + n.strana + (n.barva === 'red' ? ' sn-red' : '');
    el.setAttribute('aria-hidden', 'true');
    el.style.setProperty('--top', n.top);
    if (n.topMobil) el.style.setProperty('--top-m', n.topMobil);
    el.style.setProperty('--d', (2.4 + i * 2.3).toFixed(1) + 's');   // každý neon bliká v jinou chvíli
    el.innerHTML = SVG[n.tvar];
    s.insertBefore(el, s.firstChild);
    neons.push({ el: el, sec: s, k: n.rychlost });
  });
  if ('IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('is-on', en.isIntersecting); });
    }, { threshold: .15 });
    neons.forEach(function (n) { nio.observe(n.el); });
  } else neons.forEach(function (n) { n.el.classList.add('is-on'); });
  function neonFrame() {
    if (reduce) return;
    var c = scrollY + innerHeight / 2;
    neons.forEach(function (n) {
      var off = c - (n.sec.offsetTop + n.sec.offsetHeight / 2);
      var y = Math.max(-60, Math.min(60, off * n.k));          // posun nejvýš o 60 px
      n.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
  }

  buildRail();
  frame();
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { layoutRail(); req(); });
  addEventListener('load', function () { layoutRail(); req(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { layoutRail(); req(); }).observe(document.body);

  /* ---------- rok v patičce ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
