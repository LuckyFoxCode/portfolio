<script setup lang="ts">
const { isHoliday } = useHolidayMode();
const route = useRoute();

const viewportWidth = ref(1280);
const scrollProgress = ref(0);
const hasScroll = ref(false);
let rafId: number | null = null;

interface BulbTone {
  id: string;
  className: string;
}

const TONES: BulbTone[] = [
  { id: 'emerald', className: 'text-emerald-500 dark:text-emerald-400' },
  { id: 'amber', className: 'text-amber-500 dark:text-amber-300' },
  { id: 'teal', className: 'text-teal-500 dark:text-teal-300' },
  { id: 'warm', className: 'text-amber-600 dark:text-amber-100' },
];

const DURATIONS = [2.6, 3.1, 3.7, 2.9, 4.1, 3.4] as const;

const bulbCount = computed(() => Math.max(10, Math.min(40, Math.floor(viewportWidth.value / 42))));

const bulbs = computed(() => {
  const count = bulbCount.value;
  const seg = viewportWidth.value / count;

  return Array.from({ length: count }, (_, index) => {
    const x = (index + 0.5) * seg;
    const threshold = count > 1 ? index / (count - 1) : 0;
    const isLit = hasScroll.value && scrollProgress.value > 0 && threshold <= scrollProgress.value;
    const tone = TONES[index % TONES.length]!;
    const duration = DURATIONS[index % DURATIONS.length]!;
    const delay = -((index * 0.67) % duration);

    return {
      index,
      x,
      tone,
      isLit,
      style: {
        '--twinkle-duration': `${duration}s`,
        '--twinkle-delay': `${delay.toFixed(2)}s`,
      },
    };
  });
});

const wirePath = computed(() => {
  const count = bulbCount.value;
  const seg = viewportWidth.value / count;
  const segments: string[] = ['M 0 1'];

  for (let i = 0; i < count; i++) {
    const cx = (i + 0.5) * seg;
    const xEnd = (i + 1) * seg;
    segments.push(`Q ${cx.toFixed(1)} 16 ${xEnd.toFixed(1)} 1`);
  }

  return segments.join(' ');
});

function updateMetrics() {
  rafId = null;
  viewportWidth.value = window.innerWidth;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  hasScroll.value = maxScroll > 10;
  scrollProgress.value = hasScroll.value ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
}

function scheduleUpdate() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateMetrics);
  }
}

let listenersAttached = false;

function attachListeners() {
  if (listenersAttached) return;
  listenersAttached = true;
  updateMetrics();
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
    (active) => {
      if (active) {
        attachListeners();
      } else {
        detachListeners();
      }
    },
    { immediate: true },
  );
});

watch(
  () => route.fullPath,
  () => {
    if (import.meta.client && isHoliday.value) {
      nextTick(scheduleUpdate);
    }
  },
);

onUnmounted(() => {
  detachListeners();
});
</script>

<template>
  <div
    v-if="isHoliday"
    aria-hidden="true"
    class="pointer-events-none fixed inset-x-0 top-(--ui-header-height) z-30 overflow-hidden print:hidden"
  >
    <svg
      :viewBox="`0 0 ${viewportWidth} 28`"
      class="block h-[28px] w-full"
    >
      <defs>
        <radialGradient
          id="garland-glow-emerald"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stop-color="#34d399"
            stop-opacity="0.7"
          />
          <stop
            offset="45%"
            stop-color="#10b981"
            stop-opacity="0.24"
          />
          <stop
            offset="100%"
            stop-color="#10b981"
            stop-opacity="0"
          />
        </radialGradient>

        <radialGradient
          id="garland-glow-amber"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stop-color="#fcd34d"
            stop-opacity="0.7"
          />
          <stop
            offset="45%"
            stop-color="#f59e0b"
            stop-opacity="0.24"
          />
          <stop
            offset="100%"
            stop-color="#f59e0b"
            stop-opacity="0"
          />
        </radialGradient>

        <radialGradient
          id="garland-glow-teal"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stop-color="#5eead4"
            stop-opacity="0.68"
          />
          <stop
            offset="45%"
            stop-color="#14b8a6"
            stop-opacity="0.22"
          />
          <stop
            offset="100%"
            stop-color="#14b8a6"
            stop-opacity="0"
          />
        </radialGradient>

        <radialGradient
          id="garland-glow-warm"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stop-color="#fef3c7"
            stop-opacity="0.75"
          />
          <stop
            offset="45%"
            stop-color="#f59e0b"
            stop-opacity="0.22"
          />
          <stop
            offset="100%"
            stop-color="#f59e0b"
            stop-opacity="0"
          />
        </radialGradient>
      </defs>

      <path
        :d="wirePath"
        fill="none"
        stroke-width="1"
        class="stroke-zinc-300/85 dark:stroke-white/15"
      />

      <g
        v-for="bulb in bulbs"
        :key="bulb.index"
        :class="bulb.tone.className"
        :style="bulb.style"
      >
        <!-- Soft radial glow halo -->
        <circle
          :cx="bulb.x"
          cy="14.2"
          :r="bulb.isLit ? 12.5 : 7"
          :fill="`url(#garland-glow-${bulb.tone.id})`"
          class="motion-safe:transition-opacity motion-safe:duration-300"
          :class="bulb.isLit ? 'garland-halo-lit opacity-90' : 'opacity-25 dark:opacity-35'"
        />

        <!-- Wire socket -->
        <rect
          :x="bulb.x - 1.3"
          y="7.8"
          width="2.6"
          height="2.4"
          rx="0.6"
          class="fill-zinc-400/90 dark:fill-zinc-600"
        />

        <!-- Mini bulb (soft teardrop ellipse) -->
        <ellipse
          :cx="bulb.x"
          cy="13.8"
          :rx="bulb.isLit ? 2.7 : 2.2"
          :ry="bulb.isLit ? 3.8 : 3.1"
          fill="currentColor"
          class="motion-safe:transition-opacity motion-safe:duration-250"
          :class="bulb.isLit ? 'garland-bulb-lit opacity-100' : 'garland-bulb-idle opacity-40'"
        />

        <!-- Specular highlight -->
        <ellipse
          :cx="bulb.x - 0.7"
          cy="12.6"
          :rx="bulb.isLit ? 0.75 : 0.55"
          :ry="bulb.isLit ? 1.15 : 0.85"
          fill="#ffffff"
          :opacity="bulb.isLit ? 0.8 : 0.4"
        />
      </g>
    </svg>
  </div>
</template>
