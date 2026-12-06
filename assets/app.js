/* app.js · App-Hülle für konstantinwendel.de · v1 — keine Abhängigkeiten */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var path = location.pathname.replace(/index\.html$/, '');
  var isHome = path === '/', isTool = path.indexOf('/tools/') === 0;
  var isRoot = isHome || path === '/coach/' || path === '/erkenntnisse/';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), coarse = matchMedia('(pointer: coarse)');
  var COLOR = { light: '#F5F4F0', dark: '#0E0E10' };
  function $$(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function beh() { return reduce.matches ? 'auto' : 'smooth'; }
  function svg(i) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + i + '</svg>'; }

  var I = {
    start: svg('<path class="kw-f" d="M3.75 10.4 12 4l8.25 6.4V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.25H9v5.25H5.25a1.5 1.5 0 0 1-1.5-1.5z"/>'),
    tools: svg('<rect class="kw-f" x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect class="kw-f" x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect class="kw-f" x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect class="kw-f" x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>'),
    tag: svg('<circle class="kw-f" cx="12" cy="12" r="8.5"/><path d="m8.4 12.3 2.5 2.5 4.8-5.2"/>'),
    ins: svg('<path class="kw-f" d="M12 6.6C10.2 5.3 7.8 4.7 4 4.8v13.4c3.8-.1 6.2.5 8 1.8 1.8-1.3 4.2-1.9 8-1.8V4.8c-3.8-.1-6.2.5-8 1.8z"/><path d="M12 6.6V20"/>'),
    more: svg('<circle class="kw-f" cx="12" cy="12" r="8.5"/><circle class="kw-d" cx="8" cy="12" r="1.15"/><circle class="kw-d" cx="12" cy="12" r="1.15"/><circle class="kw-d" cx="16" cy="12" r="1.15"/>'),
    back: svg('<path d="M15 4.5 7.5 12l7.5 7.5"/>'),
    share: svg('<path d="M12 14.5V3.5M8 7.5l4-4 4 4M7.5 10.5H6.25a1.5 1.5 0 0 0-1.5 1.5v7a1.5 1.5 0 0 0 1.5 1.5h11.5a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H16.5"/>'),
    system: svg('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/>'),
    light: svg('<circle cx="12" cy="12" r="3.75"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'),
    dark: svg('<path d="M19 14.6A7.5 7.5 0 0 1 9.4 5a7.5 7.5 0 1 0 9.6 9.6z"/>')
  };
  var BRAND = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect class="kw-m1" width="40" height="40" rx="9"/><text class="kw-m2" x="20" y="26" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17">KW</text><rect class="kw-m3" x="12" y="29.5" width="16" height="2.5" rx="1.25"/></svg>';
  var TABS = [['start', '/', 'Start'], ['tools', '/#tools', 'Werkzeuge'], ['tag', '/coach/#tag', 'Mein Tag'], ['ins', '/erkenntnisse/', 'Erkenntnisse'], ['more', '', 'Mehr']];
  var LINKS = [['tools', '/#tools', 'Werkzeuge'], ['tag', '/coach/#tag', 'Mein Tag'], ['ins', '/erkenntnisse/', 'Erkenntnisse'], ['coach', '/coach/#coach', 'Coach']];

  /* ---- Darstellung ---- */
  function getPref() { var t; try { t = localStorage.getItem('theme'); } catch (e) {} return t === 'light' || t === 'dark' ? t : 'system'; }
  function apply(p) {
    if (p === 'system') html.removeAttribute('data-theme'); else html.setAttribute('data-theme', p);
    $$('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute('content', p !== 'system' ? COLOR[p] : (/dark/.test(m.getAttribute('media') || '') ? COLOR.dark : COLOR.light));
    });
    $$('[data-theme-set]').forEach(function (b) { var on = b.getAttribute('data-theme-set') === p; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  }
  function setPref(p) {
    try { localStorage.setItem('theme', p); } catch (e) {}
    if (d.startViewTransition && !reduce.matches) d.startViewTransition(function () { apply(p); }); else apply(p);
  }
  addEventListener('storage', function (e) { if (e.key === 'theme') apply(getPref()); });
  function themeControl(iconOnly) {
    var el = d.createElement('div');
    el.className = 'kw-seg ' + (iconOnly ? 'kw-seg-top' : 'kw-seg-sheet');
    el.setAttribute('role', 'radiogroup'); el.setAttribute('aria-label', 'Darstellung');
    el.innerHTML = [['system', 'System'], ['light', 'Hell'], ['dark', 'Dunkel']].map(function (t) {
      return '<button type="button" role="radio" data-theme-set="' + t[0] + '"' + (iconOnly ? ' aria-label="' + t[1] + '" title="' + t[1] + '">' + I[t[0]] : '>' + I[t[0]] + '<span>' + t[1] + '</span>') + '</button>';
    }).join('');
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-theme-set]'); if (b) setPref(b.getAttribute('data-theme-set')); });
    el.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return;
      e.preventDefault(); var bs = $$('button', el), i = bs.indexOf(d.activeElement), n = bs[(i + k + bs.length) % bs.length];
      n.focus(); setPref(n.getAttribute('data-theme-set'));
    });
    return el;
  }

  /* ---- Navigation ---- */
  function currentKey() {
    if (isTool) return 'tools';
    if (path.indexOf('/coach/') === 0) return 'tag';
    if (path.indexOf('/erkenntnisse/') === 0) return 'ins';
    if (isHome) return location.hash === '#tools' ? 'tools' : 'start';
    return '';
  }
  function setActive(k, linkK) {
    $$('.kw-tabbar [data-k]').forEach(function (a) { a.getAttribute('data-k') === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    $$('.kw-links [data-k]').forEach(function (a) { a.getAttribute('data-k') === (linkK || k) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  }
  function onNav(e) {
    var a = e.target.closest('[data-k]'); if (!a) return;
    var k = a.getAttribute('data-k');
    if (k === 'more') { e.preventDefault(); openMore(); return; }
    var url = new URL(a.getAttribute('href'), location.href);
    if (url.pathname !== location.pathname) return;               /* normal navigation (+ view transition) */
    e.preventDefault();
    var id = url.hash.slice(1), tab = id && d.querySelector('.tabs [data-t="' + id + '"]'), target = id && !tab && d.getElementById(id);
    if (tab) tab.click();
    if (target) target.scrollIntoView({ behavior: beh(), block: 'start' }); else scrollTo({ top: 0, behavior: beh() });
    if (!tab) { try { history.replaceState(null, '', url.pathname + url.search + url.hash); } catch (_) {} }
    setActive(k === 'coach' ? 'tag' : k, k);
  }
  function backInfo() {
    if (isRoot) return null;
    var b = { href: isTool ? '/#tools' : '/', label: isTool ? 'Werkzeuge' : 'Start', hist: false };
    try {
      var r = new URL(d.referrer);
      if (r.origin === location.origin && r.pathname !== location.pathname) {
        b.hist = history.length > 1;
        b.label = ({ '/': isTool ? 'Werkzeuge' : 'Start', '/coach/': 'Mein Tag', '/erkenntnisse/': 'Erkenntnisse' })[r.pathname] || 'Zurück';
      }
    } catch (e) {}
    return b;
  }
  function buildAppbar() {
    var h1 = d.querySelector('h1'), title = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : d.title, back = backInfo();
    var bar = d.createElement('div'); bar.className = 'kw-appbar';
    bar.innerHTML =
      (back ? '<a class="kw-back" href="' + back.href + '">' + I.back + '<span>' + esc(back.label) + '</span></a>' : '') +
      '<a class="kw-brand" href="/">' + BRAND + '<span>Konstantin Wendel</span></a>' +
      '<p class="kw-title" aria-hidden="true">' + esc(title) + '</p>' +
      '<nav class="kw-links" aria-label="Hauptnavigation">' + LINKS.map(function (l) { return '<a href="' + l[1] + '" data-k="' + l[0] + '">' + l[2] + '</a>'; }).join('') + '</nav>' +
      '<div class="kw-actions">' + (isTool ? '<button type="button" class="kw-icon kw-share" aria-label="Teilen">' + I.share + '</button>' : '') + '</div>';
    bar.querySelector('.kw-actions').appendChild(themeControl(true));
    if (back && back.hist) bar.querySelector('.kw-back').addEventListener('click', function (e) { e.preventDefault(); history.back(); });
    var sh = bar.querySelector('.kw-share'); if (sh) sh.addEventListener('click', share);
    bar.querySelector('.kw-links').addEventListener('click', onNav);
    d.body.insertBefore(bar, d.body.firstChild);
    var onScroll = function () { bar.classList.toggle('is-scrolled', scrollY > 2); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (h1 && 'IntersectionObserver' in window) {
      var h = bar.offsetHeight;
      new IntersectionObserver(function (es) { var e = es[0]; bar.classList.toggle('is-compact', !e.isIntersecting && e.boundingClientRect.top < h); },
        { rootMargin: '-' + h + 'px 0px 0px 0px' }).observe(h1);
    }
  }
  function buildTabbar() {
    var nav = d.createElement('nav'); nav.className = 'kw-tabbar'; nav.setAttribute('aria-label', 'Hauptnavigation');
    nav.innerHTML = TABS.map(function (t) {
      return t[1] ? '<a href="' + t[1] + '" data-k="' + t[0] + '">' + I[t[0]] + '<span>' + t[2] + '</span></a>'
                  : '<button type="button" data-k="' + t[0] + '" aria-haspopup="dialog">' + I[t[0]] + '<span>' + t[2] + '</span></button>';
    }).join('');
    nav.addEventListener('click', onNav);
    d.body.appendChild(nav);
  }
  function crumb() {
    var h = d.querySelector('header h1'); if (!h) return;
    var c = d.createElement('a'); c.className = 'kw-crumb'; c.href = '/#tools'; c.innerHTML = I.back + 'Alle Werkzeuge';
    h.parentNode.insertBefore(c, h);
  }
  function homeExtras() {
    var h1 = d.querySelector('.hero h1');
    if (h1 && window.Intl) { var k = d.createElement('p'); k.className = 'kw-kicker'; k.textContent = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()); h1.parentNode.insertBefore(k, h1); }
    $$('#tlist .grp').forEach(function (g) {
      var gh = g.querySelector('.gh'), b = d.querySelector('#tcat [data-cat="' + g.getAttribute('data-cat') + '"]'); if (!gh || !b) return;
      var all = d.createElement('button'); all.type = 'button'; all.className = 'kw-all'; all.textContent = 'Alle';
      all.setAttribute('aria-label', 'Alle Werkzeuge aus „' + (g.getAttribute('aria-label') || '') + '“ anzeigen');
      all.addEventListener('click', function () { b.click(); d.getElementById('tools').scrollIntoView({ behavior: beh() }); });
      gh.appendChild(all);
    });
    var tools = d.getElementById('tools');
    if (tools) { var spy = function () { setActive(tools.getBoundingClientRect().top < innerHeight * 0.3 ? 'tools' : 'start'); }; addEventListener('scroll', spy, { passive: true }); spy(); }
  }
  function tabsFollow() {
    $$('.tabs').forEach(function (t) {
      function center() {
        var s = t.querySelector('[aria-selected="true"],[aria-current="page"]');
        if (path === '/coach/' && s && s.getAttribute('data-t')) setActive('tag', s.getAttribute('data-t') === 'tag' ? 'tag' : 'coach');
        if (!s || t.scrollWidth <= t.clientWidth) return;
        t.scrollTo({ left: s.getBoundingClientRect().left - t.getBoundingClientRect().left + t.scrollLeft - (t.clientWidth - s.offsetWidth) / 2, behavior: beh() });
      }
      new MutationObserver(center).observe(t, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'aria-current'] });
      center();
    });
  }
  function keyboardAware() {
    if (!coarse.matches) return;
    var F = 'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]),textarea,select,[contenteditable]';
    d.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches(F)) html.classList.add('kw-kb'); });
    d.addEventListener('focusout', function () { setTimeout(function () { var a = d.activeElement; if (!a || !a.matches || !a.matches(F)) html.classList.remove('kw-kb'); }, 60); });
  }

  /* ---- Teilen + Hinweis ---- */
  function say(m) {
    var t = d.getElementById('kw-toast');
    if (!t) { t = d.createElement('div'); t.id = 'kw-toast'; t.setAttribute('role', 'status'); d.body.appendChild(t); }
    t.textContent = m; t.classList.add('on'); clearTimeout(say.h); say.h = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }
  function share() {
    var data = { title: d.title, url: location.origin + location.pathname };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(data.url) : Promise.reject()).then(function () { say('Link kopiert'); }, function () { say(data.url); });
  }

  /* ---- „Mehr“-Blatt ---- */
  var more, deferredInstall;
  function row(href, label, sub) { return '<li><a class="kw-row" href="' + href + '"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span></a></li>'; }
  function openMore() {
    if (!more) {
      more = d.createElement('dialog'); more.className = 'kw-sheet'; more.setAttribute('aria-labelledby', 'kw-more-h');
      more.innerHTML = '<div class="kw-sheet-in"><div class="kw-sheet-top"><div class="kw-grab" aria-hidden="true"></div>' +
        '<div class="kw-sheet-h"><h2 id="kw-more-h">Mehr</h2><button type="button" class="kw-done" data-close>Fertig</button></div></div>' +
        '<ul class="kw-glist">' + row('/coach/#coach', 'Coach starten', 'Ein paar Fragen, dann passende Werkzeuge') + row('/#ueber', 'Über mich') + row('/#kontakt', 'Kontakt') + '</ul>' +
        '<p class="kw-glist-h">Darstellung</p><div class="kw-glist kw-pad" data-theme-box></div>' +
        '<div data-install hidden></div>' +
        '<ul class="kw-glist">' + row('/impressum/', 'Impressum') + row('/datenschutz/', 'Datenschutz') + '</ul>' +
        '<p class="kw-foot">Ohne Anmeldung, ohne Tracking. Deine Einträge bleiben in diesem Browser.</p></div>';
      more.querySelector('[data-theme-box]').appendChild(themeControl(false));
      more.addEventListener('click', function (e) {
        if (e.target === more || e.target.closest('[data-close]')) closeMore();
        else if (e.target.closest('a')) closeMore(true);
        else if (e.target.closest('[data-do-install]') && deferredInstall) { deferredInstall.prompt(); deferredInstall = null; installRow(); }
      });
      more.addEventListener('cancel', function (e) { e.preventDefault(); closeMore(); });
      dragToClose(more.querySelector('.kw-sheet-top'));
      d.body.appendChild(more);
    }
    apply(getPref()); installRow(); more.showModal();
  }
  function closeMore(now) {
    if (!more || !more.open) return;
    if (now || reduce.matches) { more.close(); return; }
    more.classList.add('is-closing');
    more.addEventListener('animationend', function f() { more.removeEventListener('animationend', f); more.classList.remove('is-closing'); more.close(); });
  }
  function dragToClose(h) {
    var y0 = null, dy = 0;
    function reset() { more.style.transition = 'transform var(--dur-2) var(--ease)'; more.style.transform = ''; y0 = null; }
    h.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; h.setPointerCapture(e.pointerId); more.style.transition = 'none'; });
    h.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); more.style.transform = 'translateY(' + dy + 'px)'; });
    h.addEventListener('pointerup', function () { if (y0 === null) return; var far = dy > 80; reset(); if (far) closeMore(true); });
    h.addEventListener('pointercancel', reset);
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; installRow(); });
  function installRow() {
    if (!more) return;
    var box = more.querySelector('[data-install]');
    var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (standalone || (!deferredInstall && !ios)) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<p class="kw-glist-h">App</p>' + (deferredInstall
      ? '<ul class="kw-glist"><li><button type="button" class="kw-row" data-do-install><span>Als App installieren<small>Startet ohne Browserleiste und funktioniert offline</small></span></button></li></ul>'
      : '<div class="kw-glist kw-pad"><p class="kw-hint">Tippe unten auf <b>Teilen</b> und dann auf <b>Zum Home-Bildschirm</b>. Dann öffnet sich die Seite wie eine App, auch offline.</p></div>');
  }

  /* ---- Service Worker ---- */
  function registerSW() {
    if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || location.hostname === 'localhost')) return;
    addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }

  /* ---- Start ---- */
  apply(getPref());
  buildAppbar(); buildTabbar(); setActive(currentKey());
  if (isHome) homeExtras();
  if (isTool) crumb();
  tabsFollow(); keyboardAware(); registerSW();
})();
