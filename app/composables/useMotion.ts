import { gsap } from 'gsap';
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
    if (!scope.value) return;

    mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(setup, scope.value ?? undefined);
      return () => ctx.revert();
    });
  });

  onUnmounted(() => {
    mm?.revert();
    mm = null;
  });
}

/**
 * Animates elements into view when they enter the viewport using ScrollTrigger.
 * Must be called inside a `useGsap` setup callback.
 */
export function revealOnScroll(targets: gsap.TweenTarget, options: RevealOptions = {}) {
  const { y = 20, duration = 0.55, stagger = 0.08, delay = 0, start = 'top 88%' } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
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
  });
}
