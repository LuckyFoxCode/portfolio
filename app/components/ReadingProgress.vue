<script setup lang="ts">
const { isHoliday } = useHolidayMode();
const progress = ref(0);
let rafId: number | null = null;

function computeProgress() {
  rafId = null;

  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  progress.value = Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

function scheduleUpdate() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(computeProgress);
  }
}

let listenersAttached = false;

function attachListeners() {
  if (listenersAttached) return;
  listenersAttached = true;
  computeProgress();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
}

function detachListeners() {
  if (!listenersAttached) return;
  listenersAttached = false;
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
}

onMounted(() => {
  watch(
    isHoliday,
    (holiday) => {
      if (!holiday) {
        attachListeners();
      } else {
        detachListeners();
      }
    },
    { immediate: true },
  );
});

onUnmounted(() => {
  detachListeners();
});
</script>

<template>
  <div
    v-if="!isHoliday"
    aria-hidden="true"
    class="pointer-events-none fixed inset-x-0 top-(--ui-header-height) z-30 h-0.5 bg-zinc-200/40 dark:bg-white/5"
  >
    <div
      class="h-full w-full origin-left bg-linear-to-r from-emerald-500 via-emerald-400 to-teal-400 will-change-transform"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
