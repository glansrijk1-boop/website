(() => {
  'use strict';
  const welcome = document.getElementById('gr-welcome');
  if (!welcome || typeof welcome.showModal !== 'function' || location.hash) return;
  const storageKey = 'glansrijk-welcome-seen-v1';
  // Fail open when local storage is unavailable or disabled. No tracking.
  try { if (localStorage.getItem(storageKey) === '1') return; } catch (_) { return; }
  const finish = (services) => {
    try { localStorage.setItem(storageKey, '1'); } catch (_) { /* site remains usable */ }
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
