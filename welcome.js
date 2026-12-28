(() => {
  'use strict';
  const welcome = document.getElementById('gr-welcome');
  if (!welcome || typeof welcome.showModal !== 'function' || location.hash) return;
  // Every new visit, without interrupting navigation within the site.
  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type === 'back_forward') return;
  if (document.referrer) {
    try {
      const previous = new URL(document.referrer);
      const current = new URL(location.href);
      const host = url => url.hostname.replace(/^www\./, '');
      const homes = new Set(['/', '/index.html', '/en/', '/en/index.html', '/nl/', '/nl/index.html']);
      const language = path => path.startsWith('/en/') ? 'en' : 'nl';
      const languageSwitch = homes.has(previous.pathname) && homes.has(current.pathname) &&
        language(previous.pathname) !== language(current.pathname);
      if (host(previous) === host(current) && !languageSwitch && navigation?.type !== 'reload') return;
    } catch (_) { /* A missing referrer must not prevent a visit. */ }
  }
  const finish = (services) => {
    if (welcome.open) welcome.close();
    const target = services ? document.getElementById('services') : document.querySelector('main');
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      if (services) target.scrollIntoView({block:'start'});
      else window.scrollTo({top:0,behavior:'instant'});
    }
  };
  welcome.querySelector('[data-gr-services]').addEventListener('click', () => finish(true));
  welcome.querySelector('[data-gr-skip]').addEventListener('click', () => finish(false));
  welcome.addEventListener('cancel', (event) => { event.preventDefault(); finish(false); });
  try { welcome.showModal(); } catch (_) { /* keep existing home accessible */ }
})();
