/* Microsoft Clarity for anjanipandey.com (2026-12-25). Shows how visitors move,
   click and scroll. Loaded by index.html and public/os/index.html.
   Rules (Anjani, 2026-12-25: act by the privacy laws everywhere):
   - runs ONLY after the visitor presses Accept, in every country
   - live site only, so preview and local visits never reach the numbers
   - never on /admin
   - Decline, now or later, stops it and clears its cookies
   The chat window carries data-clarity-mask, so its messages are never sent.
   The choice key is -v2 because the older Accept did not mention recording. */
(function () {
  var KEY = 'ap-cookie-consent-v2';
  var CLARITY_ID = 'zyefv12ixv';
  var live = ['anjanipandey.com', 'www.anjanipandey.com'].indexOf(location.hostname) !== -1;
  var loaded = false;

  function accepted() {
    try { return localStorage.getItem(KEY) === 'granted'; } catch (e) { return false; }
  }

  function signal(analytics) {
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: analytics });
  }

  // Called on page load, and by the cookie banner when the visitor accepts.
  window.apLoadClarity = function () {
    if (!live || !accepted() || location.pathname.indexOf('/admin') === 0) return;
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
    // Reload so nothing is running for the rest of this visit.
    setTimeout(function () { location.reload(); }, 400);
  };

  window.apLoadClarity();
})();
