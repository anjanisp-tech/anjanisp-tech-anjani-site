/* Microsoft Clarity for anjanipandey.com (2026-12-25). Shows how visitors move,
   click and scroll. Loaded by index.html and public/os/index.html.
   Same rules as metmov.com:
   - live site only, so preview and local visits never reach the numbers
   - never on /admin
   - Europe (by browser time zone; unreadable counts as Europe): only after Accept
   - elsewhere: on by default; a stored Decline always wins
   The chat window carries data-clarity-mask, so its messages are never sent. */
(function () {
  var KEY = 'ap-cookie-consent';
  var CLARITY_ID = 'zyefv12ixv';
  var live = ['anjanipandey.com', 'www.anjanipandey.com'].indexOf(location.hostname) !== -1;
  var loaded = false;

  function choice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function consentRequiredHere() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz === '' || tz.indexOf('Europe/') === 0 || tz === 'Asia/Nicosia' || tz === 'Asia/Famagusta' ||
        ['Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Reykjavik', 'Atlantic/Faroe'].indexOf(tz) !== -1;
    } catch (e) { return true; }
  }

  function signal(analytics) {
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: analytics });
  }

  // Called on page load, and by the cookie banner when the visitor accepts.
  window.apLoadClarity = function () {
    if (!live || location.pathname.indexOf('/admin') === 0) return;
    var v = choice();
    if (v === 'denied' || (v !== 'granted' && consentRequiredHere())) return;
    if (!loaded) {
      loaded = true;
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      var t = document.createElement('script');
      t.async = true;
      t.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
      document.head.appendChild(t);
    }
    signal('granted');
  };

  // Called by the cookie banner when the visitor declines.
  window.apStopClarity = function () {
    if (!loaded || typeof window.clarity !== 'function') return;
    signal('denied');
    window.clarity('consent', false);
  };

  window.apLoadClarity();
})();
