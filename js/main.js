/**
 * PAES Serviços — Application Entry Point
 */

import { initPreloader } from './preloader.js';
import { initScrollSystem } from './scroll.js';
import { initQualifier } from './qualifier.js';

function initNavigation(scrollToTarget) {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = Array.from(document.querySelectorAll('[data-drawer-link]'));

  function setDrawerOpen(open) {
    if (!toggle || !drawer) return;
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  // Smooth anchor scrolling across header, hero, and drawer
  const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));
  anchors.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (typeof scrollToTarget === 'function') {
        scrollToTarget(href);
      }
    });
  });
}

function bootstrap() {
  const scroll = initScrollSystem();
  initQualifier();
  initNavigation(scroll.scrollToTarget);
  initPreloader({
    onHeavyReveal: scroll.playHeavyReveal,
    onUnlockScroll: scroll.unlockScroll,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
