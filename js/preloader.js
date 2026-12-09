/**
 * PAES Serviços — 4-Act Cinematic Preloader (GSAP + FLIP Precision)
 *
 * Act 1 (0.0s – 1.3s) : Logo forms centered via clip-path mask + dissipating blur
 * Pause (~0.18s)      : Brief architectural poise
 * Act 2 (1.48s – 2.4s): Subtle fluid dissolution while gliding diagonally to exact header slot (FLIP)
 * Act 3 (2.25s – 2.7s): Reforms with crisp focus at top-left and hands off seamlessly to real header logo
 * Act 4 (2.72s – 3.7s): Heavy site opening (expo.inOut curtain + Hero line-by-line & image clip reveal)
 */

function waitForImage(img) {
  if (!img) return Promise.resolve();
  if (img.complete && img.naturalWidth > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    window.setTimeout(done, 800);
  });
}

export function initPreloader({ onHeavyReveal, onUnlockScroll }) {
  const preloader = document.getElementById('preloader');
  const curtain = document.getElementById('preloader-curtain');
  const logoStage = document.getElementById('preloader-logo-stage');
  const logoWrap = document.getElementById('preloader-logo-wrap');
  const preloaderLogo = document.getElementById('preloader-logo');
  const headerLogo = document.getElementById('header-logo-img');

  const finishImmediately = () => {
    document.documentElement.classList.remove('is-loading', 'is-logo-flight');
    if (preloader) preloader.classList.add('is-done');
    if (typeof onHeavyReveal === 'function') onHeavyReveal(true);
    if (typeof onUnlockScroll === 'function') onUnlockScroll();
  };

  if (!preloader || !curtain || !logoWrap || typeof window.gsap === 'undefined') {
    finishImmediately();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    finishImmediately();
    return;
  }

  // Keep header logo invisible while reserving its exact measurable slot
  document.documentElement.classList.add('is-logo-flight');
  window.scrollTo(0, 0);

  Promise.all([waitForImage(preloaderLogo), waitForImage(headerLogo)]).then(() => {
    const gsap = window.gsap;

    // Measure unscaled center start rect vs exact header target rect BEFORE applying Act 1 initial scale
    gsap.set(logoWrap, { x: 0, y: 0, scale: 1 });
    const startRect = logoWrap.getBoundingClientRect();
    const targetRect = headerLogo ? headerLogo.getBoundingClientRect() : null;

    const flip =
      targetRect && targetRect.width > 0 && startRect.width > 0
        ? {
            dx:
              targetRect.left +
              targetRect.width / 2 -
              (startRect.left + startRect.width / 2),
            dy:
              targetRect.top +
              targetRect.height / 2 -
              (startRect.top + startRect.height / 2),
            scale: targetRect.height / startRect.height,
          }
        : { dx: -window.innerWidth * 0.4, dy: -window.innerHeight * 0.44, scale: 0.48 };

    // Initial state for Act 1
    gsap.set(logoWrap, {
      x: 0,
      y: 0,
      scale: 0.94,
      opacity: 0,
      clipPath: 'inset(0% 100% 0% 0%)',
      filter: 'blur(9px)',
    });

    const tl = gsap.timeline();

    // ACT 1 (0.0s – 1.3s): Minimalist centered formation via geometric clip-path + blur dissipation
    tl.to(logoWrap, {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      duration: 1.3,
      ease: 'power4.inOut',
    });

    // ACT 2 (1.48s – 2.42s): Subtle deconstruction + diagonal FLIP glide to top-left header
    tl.to(
      logoWrap,
      {
        x: flip.dx,
        y: flip.dy,
        scale: flip.scale,
        duration: 0.94,
        ease: 'power4.inOut',
      },
      1.48
    )
      .to(
        logoWrap,
        {
          opacity: 0.38,
          filter: 'blur(7px)',
          duration: 0.42,
          ease: 'power2.in',
        },
        1.48
      )
      // ACT 3 (2.22s – 2.68s): Crisp reformation locked onto header slot
      .to(
        logoWrap,
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.46,
          ease: 'power3.out',
        },
        2.22
      )
      // Seamless invisible handoff to the real header logo
      .add(() => {
        document.documentElement.classList.remove('is-logo-flight');
        if (logoStage) logoStage.style.display = 'none';
      }, 2.7);

    // ACT 4 (2.72s – 3.72s): Heavy site opening ONLY after logo is locked at top-left
    tl.add(() => {
      if (typeof onHeavyReveal === 'function') onHeavyReveal(false);
    }, 2.72)
      .to(
        curtain,
        {
          yPercent: -100,
          duration: 0.98,
          ease: 'expo.inOut',
        },
        2.72
      )
      .add(() => {
        document.documentElement.classList.remove('is-loading');
        preloader.classList.add('is-done');
        if (typeof onUnlockScroll === 'function') onUnlockScroll();
      }, 3.72);
  });
}
