import type { Ref } from 'vue';

/**
 * Tracks pointer position on interactive Bento cards inside `scope` and writes
 * `--spotlight-x` / `--spotlight-y` CSS variables directly on the hovered card.
 * Active only on fine-pointer devices when `prefers-reduced-motion` is not set.
 */
export function useSpotlight(scope: Ref<HTMLElement | null>, selector = '.bento-card-interactive') {
  let rafId: number | null = null;
  let cleanup: (() => void) | null = null;

  onMounted(() => {
    const root = scope.value;
    if (!root) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || prefersReduced) return;

    let activeCard: HTMLElement | null = null;
    let cachedRect: DOMRect | null = null;
    let clientX = 0;
    let clientY = 0;

    const invalidateRect = () => {
      cachedRect = null;
    };

    const update = () => {
      rafId = null;
      if (!activeCard) return;

      cachedRect ??= activeCard.getBoundingClientRect();
      activeCard.style.setProperty('--spotlight-x', `${clientX - cachedRect.left}px`);
      activeCard.style.setProperty('--spotlight-y', `${clientY - cachedRect.top}px`);
    };

    const onPointerMove = (event: PointerEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const card = target?.closest<HTMLElement>(selector) ?? null;
      if (!card || !root.contains(card)) {
        activeCard = null;
        cachedRect = null;
        return;
      }

      if (activeCard !== card) {
        activeCard = card;
        cachedRect = null;
      }

      clientX = event.clientX;
      clientY = event.clientY;

      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    cleanup = () => {
      root.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
    };
  });

  onUnmounted(() => {
    cleanup?.();
    cleanup = null;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
}
