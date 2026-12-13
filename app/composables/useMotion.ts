import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Ref } from 'vue';

export interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
}

/**
 * Runs a GSAP animation setup inside `onMounted` scoped to `scope`,
 * respecting `prefers-reduced-motion` and reverting everything on unmount.
 */
export function useGsap(scope: Ref<HTMLElement | null>, setup: (context: gsap.Context) => void) {
  let mm: gsap.MatchMedia | null = null;

  onMounted(() => {
    if (!scope.value) {
      document.documentElement.classList.remove('motion-ready');
      return;
    }

    mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context((self) => {
        setup(self);
      }, scope.value ?? undefined);
      return () => ctx.revert();
    });

    document.documentElement.classList.remove('motion-ready');
  });

  onUnmounted(() => {
    mm?.revert();
    mm = null;
  });
}

/**
 * Animates above-the-fold hero elements immediately on mount.
 * Must be called inside a `useGsap` setup callback.
 */
export function revealHero(
  targets: gsap.TweenTarget = '[data-motion="hero"]',
  options: RevealOptions = {},
) {
  const { y = 18, duration = 0.5, stagger = 0.08, delay = 0 } = options;
  if (!gsap.utils.toArray(targets).length) return;

  return gsap.fromTo(
    targets,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    },
  );
}

/**
 * Animates a single element or tight group into view using ScrollTrigger.
 * Must be called inside a `useGsap` setup callback.
 */
export function revealOnScroll(targets: gsap.TweenTarget, options: RevealOptions = {}) {
  const { y = 20, duration = 0.55, stagger = 0.08, delay = 0, start = 'top 90%' } = options;
  if (!gsap.utils.toArray(targets).length) return;

  return gsap.fromTo(
    targets,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: Array.isArray(targets) ? targets[0] : (targets as gsap.DOMTarget),
        start,
        once: true,
      },
    },
  );
}

/**
 * Animates grid cards or list items in batches as each row enters the viewport.
 * Must be called inside a `useGsap` setup callback.
 */
export function revealBatch(targets: gsap.DOMTarget, options: RevealOptions = {}) {
  const { y = 20, duration = 0.55, stagger = 0.1, start = 'top 90%' } = options;
  if (!gsap.utils.toArray(targets).length) return;

  gsap.set(targets, { y, opacity: 0 });

  return ScrollTrigger.batch(targets, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease: 'power2.out',
        overwrite: true,
        clearProps: 'transform,opacity',
      });
    },
  });
}

export interface ScrollLineOptions {
  start?: string;
  end?: string;
  scrub?: number | boolean;
}

/**
 * Progressively draws a vertical line via GPU-friendly `scaleY` tied to scroll.
 * Must be called inside a `useGsap` setup callback.
 */
export function animateScrollLine(
  target: gsap.DOMTarget,
  trigger: gsap.DOMTarget,
  options: ScrollLineOptions = {},
) {
  const { start = 'top 78%', end = 'bottom 65%', scrub = 0.4 } = options;
  if (!gsap.utils.toArray(target).length || !gsap.utils.toArray(trigger).length) return;

  return gsap.fromTo(
    target,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub,
      },
    },
  );
}

export interface ScrollScaleOptions {
  from?: number;
  to?: number;
  start?: string;
  end?: string;
  scrub?: number | boolean;
}

/**
 * Gently scales a showcase visual as the user scrolls past it using GSAP scrub.
 * Must be called inside a `useGsap` setup callback.
 */
export function animateScrollScale(target: gsap.DOMTarget, options: ScrollScaleOptions = {}) {
  const { from = 0.96, to = 1, start = 'top 92%', end = 'center 45%', scrub = 0.5 } = options;
  if (!gsap.utils.toArray(target).length) return;

  return gsap.fromTo(
    target,
    { scale: from },
    {
      scale: to,
      ease: 'none',
      scrollTrigger: {
        trigger: target,
        start,
        end,
        scrub,
      },
    },
  );
}
