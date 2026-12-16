/*
 * TPO Lite version switch: a "Version 1 | Version 2" toggle shared by both app versions.
 *
 * Version 1 is the multi-page app at the site root; version 2 is the single-page app in v2/
 * (hash routes such as v2/#Main). Switching keeps you on the matching screen.
 *
 * Include with: <script src=".../version-switch.js" data-version="1|2" data-top="14"></script>
 * On wide screens the toggle floats in the empty middle of the top bar, so no page element moves.
 * On narrow screens, where the top bar has no free space, it sits in a slim bar above the page.
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var version = script.getAttribute('data-version') === '2' ? 2 : 1;
  var top = Number(script.getAttribute('data-top') || 14);

  // v1 page (file name without .html) -> v2 screen (hash route).
  var V1_TO_V2 = {
    'index': 'Login',
    'pea-performance': 'Main',
    'pea-calendar': 'PEACalendar',
    'recommendations': 'Recommendations',
    'rec-calendars': 'RecCalendars',
    'rec-breakdown': 'RecBreakdown',
    'rec-events': 'RecEvents',
    'rec-constraints': 'Recommendations' // v2 has no constraints screen: open its summary
  };
  var V2_TO_V1 = {};
  Object.keys(V1_TO_V2).forEach(function (page) {
    if (page !== 'rec-constraints') V2_TO_V1[V1_TO_V2[page]] = page;
  });

  function v1Page() {
    var last = location.pathname.split('/').pop() || 'index';
    return last.replace(/\.html$/, '') || 'index';
  }

  function hrefs() {
    if (version === 1) {
      return { v1: '#', v2: 'v2/#' + (V1_TO_V2[v1Page()] || 'Login') };
    }
    var screen = location.hash.slice(1) || 'Login';
    return { v1: '../' + (V2_TO_V1[screen] || 'index') + '.html', v2: '#' + screen };
  }

  var css =
    '.vswitch{position:absolute;left:50%;transform:translateX(-50%);z-index:1000;display:flex;gap:2px;padding:3px;' +
    'background:#FFFFFF;border:1px solid #D0D2DA;border-radius:999px;box-shadow:0 1px 3px rgba(0,0,0,.12);' +
    'font:600 12px/1 Inter,system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.vswitch a{display:flex;align-items:center;height:26px;padding:0 12px;border-radius:999px;color:#3A3D4D;' +
    'text-decoration:none;white-space:nowrap}' +
    '.vswitch a:hover{background:#F1F2F5;color:#14172B}' +
    '.vswitch a[aria-current="page"]{background:#1F1F1F;color:#FFFFFF}' +
    '.vswitch a:focus-visible{outline:2px solid #1F1F1F;outline-offset:2px}' +
    '@media (max-width:900px){.vswitch{position:static;transform:none;justify-content:center;border:none;' +
    'border-bottom:1px solid #E3E5EE;border-radius:0;box-shadow:none;padding:6px}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.className = 'vswitch';
  nav.setAttribute('aria-label', 'App version');
  nav.style.top = top + 'px';
  nav.innerHTML =
    '<a data-v="1" href="#">Version 1</a>' +
    '<a data-v="2" href="#">Version 2</a>';

  var links = nav.querySelectorAll('a');
  function update() {
    var h = hrefs();
    for (var i = 0; i < links.length; i++) {
      var v = Number(links[i].getAttribute('data-v'));
      links[i].setAttribute('href', v === 1 ? h.v1 : h.v2);
      if (v === version) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  }
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && Number(a.getAttribute('data-v')) === version) e.preventDefault();
  });

  update();
  window.addEventListener('hashchange', update);
  document.body.insertBefore(nav, document.body.firstChild);
})();
