/**
 * PAES Serviços — Lenis Smooth Scroll, GSAP Reveals & Horizontal Story Showcase
 */

const DESKTOP_BP = 960;

export function initScrollSystem() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  // 1. Lenis Smooth Scroll with Inertia
  let lenis = null;
  if (hasLenis && !prefersReduced) {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    // Keep smooth scroll locked until the opening curtain lifts
    lenis.stop();

    if (hasGSAP) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // Prepare Header nav & Hero elements for Act 4 heavy reveal
  if (hasGSAP && !prefersReduced) {
    window.gsap.set('.site-nav__link, .site-nav .btn-pastel, .menu-toggle', {
      y: -12,
      opacity: 0,
    });
    window.gsap.set('.hero-eyebrow', { y: 16, opacity: 0 });
    window.gsap.set('.hero-line', { yPercent: 108, opacity: 0 });
    window.gsap.set('.hero-sub', { y: 20, opacity: 0 });
    window.gsap.set('.hero-bottom', { y: 18, opacity: 0 });
    window.gsap.set('.hero-media-reveal', {
      clipPath: 'inset(100% 0% 0% 0%)',
      opacity: 1,
    });
    window.gsap.set('.hero__image', { scale: 1.12 });
  }

  // 2. Dragged Reveal for Editorial Sections
  if (hasGSAP && !prefersReduced) {
    const reveals = document.querySelectorAll('.reveal-clip');
    reveals.forEach((el) => {
      window.gsap.fromTo(
        el,
        {
          y: 32,
          opacity: 0,
          clipPath: 'inset(0% 0% 10% 0%)',
        },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // Subtle parallax on Hero image during vertical scroll
    const heroImg = document.querySelector('.hero__image');
    if (heroImg) {
      window.gsap.to(heroImg, {
        yPercent: 8,
        scale: 1.01,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // 3. Horizontal "Story" Showcase (Desktop Pin+Scrub / Mobile Native Touch Swipe)
  const storyApi = initHorizontalStories(lenis, hasGSAP, prefersReduced);

  // Act 4 Heavy Reveal: triggered ONLY after logo locks at top-left
  function playHeavyReveal(immediate = false) {
    if (!hasGSAP || prefersReduced || immediate) {
      if (hasGSAP) {
        window.gsap.set(
          '.site-nav__link, .site-nav .btn-pastel, .menu-toggle, .hero-eyebrow, .hero-line, .hero-sub, .hero-bottom, .hero-media-reveal, .hero__image',
          { clearProps: 'all' }
        );
      }
      return;
    }

    const tl = window.gsap.timeline();

    // 1. Header navigation items glide in discreetly
    tl.to(
      '.site-nav__link, .site-nav .btn-pastel, .menu-toggle',
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.055,
        ease: 'power4.out',
      },
      0.16
    )
      // 2. Hero eyebrow
      .to(
        '.hero-eyebrow',
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
        },
        0.22
      )
      // 3. Hero headline rises line-by-line from invisible masks
      .to(
        '.hero-line',
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power4.out',
        },
        0.26
      )
      // 4. Hero architectural image: heavy clip-path wipe + continuous zoom-out (1.12 -> 1.0)
      .to(
        '.hero-media-reveal',
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.12,
          ease: 'expo.inOut',
        },
        0.18
      )
      .to(
        '.hero__image',
        {
          scale: 1,
          duration: 1.38,
          ease: 'power3.out',
        },
        0.18
      )
      // 5. Subtitle + "Role para baixo" cue + 2 base metadata blocks cascade last
      .to(
        '.hero-sub',
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
        },
        0.52
      )
      .to(
        '.hero-bottom',
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        },
        0.64
      );
  }

  function unlockScroll() {
    if (lenis) {
      lenis.start();
    }
    if (hasGSAP) {
      window.setTimeout(() => {
        window.ScrollTrigger.refresh();
      }, 150);
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -16, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }

  return {
    lenis,
    playHeavyReveal,
    unlockScroll,
    scrollToTarget,
    storyApi,
  };
}

function initHorizontalStories(lenis, hasGSAP, prefersReduced) {
  const section = document.getElementById('servicos');
  const viewport = document.getElementById('stories-viewport');
  const track = document.getElementById('stories-track');
  const slides = Array.from(document.querySelectorAll('.story-slide'));
  const segs = Array.from(document.querySelectorAll('.story-progress__seg'));
  const fills = segs.map((s) => s.querySelector('.story-progress__fill'));
  const counterEl = document.getElementById('story-current');
  const activeLabelEl = document.getElementById('story-active-label');
  const hintTextEl = document.getElementById('story-hint-text');
  const prevBtn = document.getElementById('story-prev');
  const nextBtn = document.getElementById('story-next');

  if (!section || !viewport || !track || slides.length === 0) return null;

  const total = slides.length;
  let currentIndex = 0;
  let desktopTrigger = null;

  function updateStoryHUD(progress) {
    // progress in [0, 1] across (total - 1) intervals
    const clamped = Math.min(1, Math.max(0, progress));
    const exactSlide = clamped * (total - 1);
    const activeIdx = Math.min(total - 1, Math.round(exactSlide));
    currentIndex = activeIdx;

    // Update 8 editorial story segments smoothly
    const segmentFloat = clamped * total;
    fills.forEach((fill, idx) => {
      if (!fill) return;
      let pct = 0;
      if (idx < Math.floor(segmentFloat)) {
        pct = 100;
      } else if (idx === Math.floor(segmentFloat)) {
        pct = Math.max(12, (segmentFloat - idx) * 100);
      }
      if (clamped >= 0.995 && idx === total - 1) pct = 100;
      fill.style.width = `${pct}%`;
      segs[idx].classList.toggle('is-active', idx === activeIdx);
    });

    const numStr = String(activeIdx + 1).padStart(2, '0');
    if (counterEl) counterEl.textContent = numStr;
    if (activeLabelEl) {
      const name = slides[activeIdx]?.dataset.service || '';
      activeLabelEl.textContent = `${numStr} — ${name}`;
    }

    if (prevBtn) prevBtn.disabled = activeIdx === 0;
    if (nextBtn) nextBtn.disabled = activeIdx === total - 1;
  }

  function jumpToSlide(index) {
    const targetIdx = Math.min(total - 1, Math.max(0, index));
    const isDesktop = window.innerWidth > DESKTOP_BP && desktopTrigger;

    if (isDesktop) {
      const start = desktopTrigger.start;
      const end = desktopTrigger.end;
      const targetScroll = start + (end - start) * (targetIdx / (total - 1));
      if (lenis) {
        lenis.scrollTo(targetScroll, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    } else {
      const slideWidth = viewport.clientWidth;
      viewport.scrollTo({
        left: targetIdx * slideWidth,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      updateStoryHUD(targetIdx / (total - 1));
    }
  }

  // Bind controls
  segs.forEach((seg) => {
    seg.addEventListener('click', () => {
      const idx = Number(seg.dataset.storyJump || 0);
      jumpToSlide(idx);
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => jumpToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => jumpToSlide(currentIndex + 1));

  // Mobile native horizontal scroll sync
  let scrollRaf = null;
  viewport.addEventListener(
    'scroll',
    () => {
      if (window.innerWidth > DESKTOP_BP) return;
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const progress = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0;
        updateStoryHUD(progress);
        scrollRaf = null;
      });
    },
    { passive: true }
  );

  // Desktop GSAP Pin + Horizontal Scrub
  if (hasGSAP) {
    const mm = window.gsap.matchMedia();

    mm.add(`(min-width: ${DESKTOP_BP + 1}px)`, () => {
      if (hintTextEl) hintTextEl.textContent = 'Role para avançar pelos serviços';

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = window.gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: prefersReduced ? false : 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${Math.round(getDistance() * 0.9)}`,
          onUpdate: (self) => {
            updateStoryHUD(self.progress);
          },
        },
      });

      desktopTrigger = tween.scrollTrigger;
      updateStoryHUD(0);

      return () => {
        desktopTrigger = null;
        window.gsap.set(track, { clearProps: 'transform' });
      };
    });

    mm.add(`(max-width: ${DESKTOP_BP}px)`, () => {
      if (hintTextEl) hintTextEl.textContent = 'Deslize para avançar pelos serviços';
      desktopTrigger = null;
      window.gsap.set(track, { clearProps: 'transform' });
      updateStoryHUD(0);
    });
  } else {
    if (hintTextEl) {
      const isTouchOrSmall =
        window.innerWidth <= DESKTOP_BP || window.matchMedia('(pointer: coarse)').matches;
      hintTextEl.textContent = isTouchOrSmall
        ? 'Deslize para avançar pelos serviços'
        : 'Role para avançar pelos serviços';
    }
    updateStoryHUD(0);
  }

  return { jumpToSlide };
}
