/*
 * Počítadlo lidí ve fitku (napojení na ClubSpire přes endpoint v config.js).
 * - mimo otevírací dobu ukazuje „Zavřeno“ a kdy se otevírá,
 * - v otevírací době načítá počet z endpointu a vykreslí neonový prstenec,
 * - ?demo=23 v adrese ukáže vzhled s vymyšleným číslem (jen pro náhled).
 */
(function () {
  var config = window.OGYM_CONFIG || {};
  var cfg = config.occupancy || {};
  var hours = config.openingHours || null;
  var tz = config.timeZone || 'Europe/Prague';
  var demo = new URLSearchParams(location.search).get('demo');

  var cards = document.querySelectorAll('[data-occ]');
  if (!cards.length) return;

  var STR = {
    cs: {
      days: ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'],
      today: 'dnes', tomorrow: 'zítra',
      opens: function (w, t) { return 'Otevíráme ' + w + ' v ' + t + '.'; },
      closed: 'Zavřeno', inGym: 'Ve fitku', people: 'lidí',
      soon: 'Živé počítadlo brzy spustíme.', openUntil: function (t) { return 'Otevřeno do ' + t + ' · živé počítadlo brzy.'; },
      low: 'Volno – ideální čas na trénink.', mid: 'Středně obsazeno.', high: 'Vysoká obsazenost.',
      countOnly: 'Počet lidí právě teď ve fitku.', error: 'Počet se teď nepodařilo načíst.'
    },
    en: {
      days: ['on Sunday', 'on Monday', 'on Tuesday', 'on Wednesday', 'on Thursday', 'on Friday', 'on Saturday'],
      today: 'today', tomorrow: 'tomorrow',
      opens: function (w, t) { return 'We open ' + w + ' at ' + t + '.'; },
      closed: 'Closed', inGym: 'In the gym', people: 'people',
      soon: 'Live counter coming soon.', openUntil: function (t) { return 'Open until ' + t + ' · live counter coming soon.'; },
      low: 'Quiet – a great time to train.', mid: 'Moderately busy.', high: 'Very busy.',
      countOnly: 'People in the gym right now.', error: 'The count could not be loaded right now.'
    },
    de: {
      days: ['am Sonntag', 'am Montag', 'am Dienstag', 'am Mittwoch', 'am Donnerstag', 'am Freitag', 'am Samstag'],
      today: 'heute', tomorrow: 'morgen',
      opens: function (w, t) { return 'Wir öffnen ' + w + ' um ' + t + ' Uhr.'; },
      closed: 'Geschlossen', inGym: 'Im Studio', people: 'Personen',
      soon: 'Der Live-Zähler startet bald.', openUntil: function (t) { return 'Geöffnet bis ' + t + ' Uhr · Live-Zähler folgt bald.'; },
      low: 'Wenig los – ideale Zeit zum Trainieren.', mid: 'Mäßig besucht.', high: 'Stark besucht.',
      countOnly: 'Personen gerade im Studio.', error: 'Die Zahl konnte gerade nicht geladen werden.'
    }
  };
  var T = STR[(document.documentElement.lang || 'cs').slice(0, 2)] || STR.cs;
  var CIRC = 2 * Math.PI * 44; // poloměr oblouku v SVG (viewBox 100×100)

  function now() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(window.__ogymNow ? new Date(window.__ogymNow) : new Date())
      .forEach(function (x) { p[x.type] = x.value; });
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
  }
  function mins(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
  function fmt(s) { var a = s.split(':'); return +a[0] + ':' + a[1]; }
  function isOpen(n) { if (!hours) return true; var h = hours[n.day]; return !!h && n.min >= mins(h[0]) && n.min < mins(h[1]); }
  function nextOpen(n) {
    if (!hours) return '';
    for (var i = 0; i < 7; i++) {
      var d = (n.day + i) % 7, h = hours[d];
      if (!h || (i === 0 && n.min >= mins(h[0]))) continue;
      return T.opens(i === 0 ? T.today : i === 1 ? T.tomorrow : T.days[d], fmt(h[0]));
    }
    return '';
  }

  // vyznačení dnešního dne v tabulce otevírací doby
  var today = now().day;
  document.querySelectorAll('[data-day]').forEach(function (li) {
    if (li.getAttribute('data-day').split(',').indexOf(String(today)) > -1) li.classList.add('is-today');
  });

  function each(fn) { cards.forEach(fn); }
  function set(el, sel, txt) { var x = el.querySelector(sel); if (x) x.textContent = txt; }
  function arc(el, ratio, red) {
    var a = el.querySelector('.arc'); if (!a) return;
    a.style.strokeDasharray = (CIRC * ratio).toFixed(1) + ' ' + CIRC.toFixed(1);
    a.classList.toggle('red', !!red);
  }
  function state(el, cls) { el.classList.remove('is-live', 'is-closed'); if (cls) el.classList.add(cls); }

  function renderClosed(n) {
    each(function (el) {
      state(el, 'is-closed');
      set(el, '[data-occ-count]', T.closed);
      set(el, '[data-occ-unit]', '');
      set(el, '[data-occ-note]', nextOpen(n));
      set(el, '[data-occ-label]', '');
      arc(el, 0);
    });
  }
  function renderSoon(n) {
    var h = hours && n ? hours[n.day] : null;
    var note = h ? T.openUntil(fmt(h[1])) : T.soon;
    each(function (el) {
      state(el, null);
      set(el, '[data-occ-count]', '–');
      set(el, '[data-occ-unit]', '');
      set(el, '[data-occ-note]', note);
      set(el, '[data-occ-label]', T.inGym + ':');
      arc(el, 0);
    });
  }
  function renderLive(count, cap) {
    var ratio = cap ? Math.max(0, Math.min(1, count / cap)) : null;
    var note = ratio === null ? T.countOnly : ratio < .4 ? T.low : ratio < .75 ? T.mid : T.high;
    each(function (el) {
      state(el, 'is-live');
      set(el, '[data-occ-count]', String(count));
      set(el, '[data-occ-unit]', cap ? '/ ' + cap : T.people);
      set(el, '[data-occ-note]', note);
      set(el, '[data-occ-label]', T.inGym + ':');
      arc(el, ratio === null ? 1 : Math.max(ratio, .02), ratio !== null && ratio >= .75);
    });
  }
  function renderError() {
    each(function (el) {
      state(el, null);
      set(el, '[data-occ-count]', '–');
      set(el, '[data-occ-unit]', '');
      set(el, '[data-occ-note]', T.error);
      arc(el, 0);
    });
  }

  function pick(d) {
    if (typeof d === 'number') return d;
    if (!d || typeof d !== 'object') return null;
    var keys = ['count', 'inside', 'current', 'people', 'occupancy'];
    for (var i = 0; i < keys.length; i++) {
      var v = d[keys[i]];
      if (typeof v === 'number') return v;
      if (typeof v === 'string' && v.trim() !== '' && !isNaN(v)) return +v;
    }
    return null;
  }

  function update() {
    if (demo !== null) { renderLive(Math.max(0, parseInt(demo, 10) || 0), cfg.capacity || 80); return; }
    var n = now();
    if (!isOpen(n)) { renderClosed(n); return; }
    if (!cfg.endpoint) { renderSoon(n); return; }
    fetch(cfg.endpoint, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var c = pick(d);
        if (c === null) throw new Error('format');
        renderLive(c, (d && typeof d.capacity === 'number') ? d.capacity : cfg.capacity);
      })
      .catch(renderError);
  }

  update();
  setInterval(function () { if (!document.hidden) update(); }, Math.max(15, cfg.refreshSeconds || 60) * 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });
  window.OGYM_OCCUPANCY = { update: update };
})();
