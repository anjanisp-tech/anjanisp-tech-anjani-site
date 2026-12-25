import { useEffect, useState } from 'react';

// Cookie banner. Google Analytics cookies are off until Accept (set in index.html); Microsoft Clarity
// runs only after Accept, everywhere (public/clarity.js). Ad signals stay denied, always.
// The privacy page button fires 'ap-cookie-choice' to open this again, so a visitor can
// change the answer as easily as they gave it (2026-12-25).
const KEY = 'ap-cookie-consent-v2';
const OLD_KEY = 'ap-cookie-consent';

function clearAnalyticsCookies() {
  try { localStorage.removeItem('_apf_anon'); sessionStorage.removeItem('_apf_sess'); } catch (e) { /* ignore */ }
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n)).forEach((n) => {
    ['', `; domain=.${host}`, `; domain=${window.location.hostname}`].forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    });
  });
}

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      setShow(v !== 'granted' && v !== 'denied' && localStorage.getItem(OLD_KEY) !== 'denied');
    } catch (e) {
      setShow(true);
    }
    const reopen = () => setShow(true);
    window.addEventListener('ap-cookie-choice', reopen);
    return () => window.removeEventListener('ap-cookie-choice', reopen);
  }, []);

  const decide = (granted: boolean) => {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch (e) { /* ignore */ }
    const g = (window as any).gtag;
    if (typeof g === 'function') {
      g('consent', 'update', {
        analytics_storage: granted ? 'granted' : 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    // Clarity follows the same choice (helpers live in public/clarity.js).
    const w = window as any;
    if (granted) w.apLoadClarity?.();
    else { w.apStopClarity?.(); clearAnalyticsCookies(); }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 sm:p-5">
      <div className="max-w-3xl mx-auto rounded-sm bg-accent text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        {/* text-white set on the <p> itself: the base-layer p colour (grey ink) was winning
            over the parent's text-white, leaving grey on near-black (about 2:1). 2026-10-01 */}
        <p className="text-sm leading-relaxed flex-1 text-white">
          If you accept, this site uses cookies: Google Analytics to count visits and Microsoft Clarity to record how you move, click and scroll, so I can improve the pages. What you type is hidden. If you decline, no analytics cookies are set, Clarity stays off, and Google only gets a basic page count without cookies. See the{' '}
          <a href="/privacy" className="underline decoration-white/40 hover:decoration-white underline-offset-4">Privacy Policy</a>.
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={() => decide(false)}
            className="px-4 py-2 rounded-sm text-sm font-semibold border border-white/25 hover:border-white/50 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => decide(true)}
            className="px-4 py-2 rounded-sm text-sm font-semibold bg-primary hover:bg-primary/90 text-white transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}