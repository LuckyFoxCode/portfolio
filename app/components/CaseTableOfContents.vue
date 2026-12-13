<script setup lang="ts">
export interface TocLink {
  id: string;
  text: string;
  depth?: number;
}

const props = defineProps<{
  links: TocLink[];
  title: string;
}>();

const activeId = ref<string>(props.links[0]?.id ?? '');
let rafId: number | null = null;

const HEADER_OFFSET = 130;
const BOTTOM_THRESHOLD = 24;

function updateActiveHeading() {
  rafId = null;
  if (!props.links.length) return;

  const isAtBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD;

  if (isAtBottom) {
    activeId.value = props.links[props.links.length - 1]?.id ?? activeId.value;
    return;
  }

  let current = props.links[0]?.id ?? '';
  for (const link of props.links) {
    const el = document.getElementById(link.id);
    if (!el) continue;

    if (el.getBoundingClientRect().top <= HEADER_OFFSET) {
      current = link.id;
    } else {
      break;
    }
  }

  activeId.value = current;
}

function scheduleUpdate() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateActiveHeading);
  }
}

function onSelectLink(id: string) {
  activeId.value = id;
}

onMounted(() => {
  nextTick(updateActiveHeading);
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
});

watch(
  () => props.links,
  () => {
    activeId.value = props.links[0]?.id ?? '';
    nextTick(updateActiveHeading);
  },
);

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
  <nav
    v-if="props.links.length"
    :aria-label="props.title"
    class="space-y-3"
  >
    <p class="font-mono text-xs tracking-wider text-muted uppercase">
      {{ props.title }}
    </p>

    <ul class="space-y-1 border-l border-zinc-200/80 dark:border-zinc-800/80">
      <li
        v-for="link in props.links"
        :key="link.id"
      >
        <a
          :href="`#${link.id}`"
          :aria-current="activeId === link.id ? 'location' : undefined"
          class="-ml-px block border-l-2 py-1 pl-3 text-sm leading-snug transition-colors focus-visible:rounded-r focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          :class="
            activeId === link.id
              ? 'border-emerald-500 font-medium text-emerald-700 dark:border-emerald-400 dark:text-emerald-400'
              : 'border-transparent text-muted hover:border-zinc-400 hover:text-default dark:hover:border-zinc-600'
          "
          @click="onSelectLink(link.id)"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>
