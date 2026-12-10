<script setup lang="ts">
const props = defineProps<{
  target?: HTMLElement | null;
}>();

const progress = ref(0);
let rafId: number | null = null;

function computeProgress() {
  rafId = null;

  const targetEl = props.target;
  if (targetEl) {
    const rect = targetEl.getBoundingClientRect();
    const total = Math.max(rect.height - window.innerHeight * 0.6, 1);
    const scrolled = -rect.top + window.innerHeight * 0.2;
    progress.value = Math.min(1, Math.max(0, scrolled / total));
    return;
  }

  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  progress.value = Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

function scheduleUpdate() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(computeProgress);
  }
}

onMounted(() => {
  computeProgress();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
});
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-x-0 top-(--ui-header-height) z-30 h-0.5 bg-zinc-200/40 dark:bg-white/5"
  >
    <div
      class="h-full w-full origin-left bg-linear-to-r from-emerald-500 via-emerald-400 to-teal-400 will-change-transform"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
