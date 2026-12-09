/**
 * PAES Serviços — Editorial Architectural Opening (~4.0s)
 * Choreography:
 *   0.0s - 0.8s : Dual vertical architectural hairlines draw top -> bottom
 *   0.65s       : ExtraLight "PAES" wordmark rises from invisible mask
 *   1.25s       : Minimalist photographic window opens via clip-path
 *   2.15s       : Discreet "SERVIÇOS · MACAPÁ" micro-caption reveals
 *   3.95s       : Curtain lifts smoothly (0.9s) & releases scroll + Hero entrance
 */

export function initPreloader(onRevealStart) {
  const preloader = document.getElementById('preloader');

  if (!preloader) {
    document.documentElement.classList.remove('is-loading');
    if (typeof onRevealStart === 'function') onRevealStart();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ensure page starts cleanly at top while scroll is locked
  window.scrollTo(0, 0);

  if (prefersReduced) {
    preloader.classList.add('stage-lines', 'stage-wordmark', 'stage-frame', 'stage-caption');
    window.setTimeout(() => {
      document.documentElement.classList.remove('is-loading');
      preloader.classList.add('is-exiting');
      if (typeof onRevealStart === 'function') onRevealStart();
      window.setTimeout(() => preloader.classList.add('is-done'), 420);
    }, 850);
    return;
  }

  // Trigger Act 1 on next paint so CSS transitions run reliably
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      preloader.classList.add('stage-lines');
    });
  });

  // Act 2: Wordmark + Architectural Photographic Window + Micro-caption
  window.setTimeout(() => {
    preloader.classList.add('stage-wordmark');
  }, 650);

  window.setTimeout(() => {
    preloader.classList.add('stage-frame');
  }, 1250);

  window.setTimeout(() => {
    preloader.classList.add('stage-caption');
  }, 2150);

  // Act 3: Physical curtain exit at ~3.95s (within 3.8s - 4.2s)
  window.setTimeout(() => {
    document.documentElement.classList.remove('is-loading');
    preloader.classList.add('is-exiting');

    if (typeof onRevealStart === 'function') {
      onRevealStart();
    }

    window.setTimeout(() => {
      preloader.classList.add('is-done');
    }, 950);
  }, 3950);
}
