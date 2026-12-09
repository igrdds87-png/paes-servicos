/**
 * PAES Serviços — Minimalist Architectural Preloader (~4.7s)
 * Smooth eased progression 00% -> 100%, geometric SVG monogram draw,
 * and cinematic dragged curtain exit revealing the Hero.
 */

export function initPreloader(onRevealStart) {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const percentEl = document.getElementById('preloader-percent');
  const strokePath = document.getElementById('preloader-stroke');
  const innerBarLine = document.getElementById('preloader-bar-line');
  const dot = document.getElementById('preloader-dot');

  if (!preloader) {
    document.documentElement.classList.remove('is-loading');
    if (typeof onRevealStart === 'function') onRevealStart();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const durationMs = prefersReduced ? 900 : 4700;

  // Measure actual SVG path lengths for crisp draw animation
  const strokeLen = strokePath ? strokePath.getTotalLength() : 290;
  const innerLen = innerBarLine ? innerBarLine.getTotalLength() : 50;

  if (strokePath) {
    strokePath.style.strokeDasharray = `${strokeLen}`;
    strokePath.style.strokeDashoffset = `${strokeLen}`;
  }
  if (innerBarLine) {
    innerBarLine.style.strokeDasharray = `${innerLen}`;
    innerBarLine.style.strokeDashoffset = `${innerLen}`;
  }

  // Smooth architectural ease curve (gentle start, fluid middle, poised finish)
  const easeProgress = (t) => {
    // Blend of cubic ease-in-out and subtle deceleration near completion
    const cubic = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    return Math.min(1, Math.max(0, cubic * 0.85 + t * 0.15));
  };

  const startTime = performance.now();

  function frame(now) {
    const elapsed = now - startTime;
    const raw = Math.min(1, elapsed / durationMs);
    const eased = easeProgress(raw);
    const pct = Math.round(eased * 100);

    if (bar) bar.style.width = `${(eased * 100).toFixed(2)}%`;
    if (percentEl) percentEl.textContent = `${String(pct).padStart(2, '0')}%`;

    // Stage 1: Outer geometric P outline (0% -> 72%)
    if (strokePath) {
      const p1 = Math.min(1, eased / 0.72);
      strokePath.style.strokeDashoffset = `${strokeLen * (1 - p1)}`;
    }

    // Stage 2: Inner horizontal architectural bar (50% -> 84%)
    if (innerBarLine) {
      const p2 = Math.min(1, Math.max(0, (eased - 0.5) / 0.34));
      innerBarLine.style.strokeDashoffset = `${innerLen * (1 - p2)}`;
    }

    // Stage 3: Signature geometric dot (76% -> 96%)
    if (dot) {
      const p3 = Math.min(1, Math.max(0, (eased - 0.76) / 0.2));
      dot.style.opacity = `${p3}`;
      dot.style.transform = `scale(${0.4 + 0.6 * p3})`;
    }

    if (raw < 1) {
      requestAnimationFrame(frame);
    } else {
      // Brief architectural beat at 100%, then lift the curtain
      window.setTimeout(() => {
        document.documentElement.classList.remove('is-loading');
        preloader.classList.add('is-exiting');

        if (typeof onRevealStart === 'function') {
          onRevealStart();
        }

        window.setTimeout(() => {
          preloader.classList.add('is-done');
        }, prefersReduced ? 400 : 1200);
      }, prefersReduced ? 80 : 220);
    }
  }

  requestAnimationFrame(frame);
}
