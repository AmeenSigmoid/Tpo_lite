/*
 * TPO Lite app shell: top bar + section sidebar shared by every signed-in page.
 *
 * Usage: <div id="app" data-page="pea-performance" data-status="Data refreshed: [DATE]"></div>
 * The shell renders the header and sidebar, then a #view-root for the page view.
 */
(function (global) {
  'use strict';

  var REGION_KEY = 'tpo.region';

  var ICONS = {
    pea: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"></path>',
    rec: '<path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z"></path>'
  };

  var NAV = [
    { id: 'pea', label: 'Post Event Analysis', items: [
      { page: 'pea-performance', href: 'pea-performance.html', label: 'Performance' },
      { page: 'pea-calendar', href: 'pea-calendar.html', label: 'Promo calendar' }
    ] },
    { id: 'rec', label: 'Recommendations', items: [
      { page: 'recommendations', href: 'recommendations.html', label: 'Summary' },
      { page: 'rec-calendars', href: 'rec-calendars.html', label: 'Calendars' },
      { page: 'rec-breakdown', href: 'rec-breakdown.html', label: 'Plan breakdown' },
      { page: 'rec-events', href: 'rec-events.html', label: 'Event detail' },
      { page: 'rec-constraints', href: 'rec-constraints.html', label: 'Constraints used' }
    ] }
  ];

  function getRegion() {
    try { return localStorage.getItem(REGION_KEY) || 'APAC'; } catch (e) { return 'APAC'; }
  }

  function setRegion(region) {
    try { localStorage.setItem(REGION_KEY, region); } catch (e) { /* storage unavailable */ }
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function icon(id) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[id] + '</svg>';
  }

  function render(root) {
    var page = root.getAttribute('data-page');
    var status = root.getAttribute('data-status') || '';
    var region = esc(getRegion());

    var groups = NAV.map(function (g) {
      var links = g.items.map(function (it) {
        var current = it.page === page ? ' aria-current="page"' : '';
        return '<a class="side-link" href="' + it.href + '"' + current + '>' + esc(it.label) + '</a>';
      }).join('');
      return '<div><div class="side-heading">' + icon(g.id) + esc(g.label) + '</div>' +
        '<nav class="side-nav" aria-label="' + esc(g.label) + '">' + links + '</nav></div>';
    }).join('');

    root.classList.add('app');
    root.innerHTML =
      '<header class="topbar">' +
        '<a class="brand" href="pea-performance.html">TPO Lite</a>' +
        '<span class="region-pill">' + region + '</span>' +
        '<div class="topbar-right">' +
          '<span>' + esc(status) + '</span>' +
          '<span class="avatar" title="Signed in as RGM lead">RL</span>' +
          '<a class="signout" href="index.html">Sign out</a>' +
        '</div>' +
      '</header>' +
      '<div class="app-body">' +
        '<aside class="sidebar" aria-label="Sections">' + groups +
          '<div class="region-card"><span class="muted">Region</span><strong>' + region + '</strong>' +
          '<a href="index.html">Change region</a></div>' +
        '</aside>' +
        '<div class="app-content" id="view-root"></div>' +
      '</div>';
  }

  global.TPO = global.TPO || {};
  global.TPO.shell = { render: render, nav: NAV, getRegion: getRegion, setRegion: setRegion };

  var root = document.getElementById('app');
  if (root && root.hasAttribute('data-page')) render(root);
})(window);
