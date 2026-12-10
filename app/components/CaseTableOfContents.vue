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
let observer: IntersectionObserver | null = null;

function setupObserver() {
  observer?.disconnect();
  observer = null;

  if (!props.links.length) return;
  activeId.value = props.links[0]?.id ?? '';

  const elements = props.links
    .map((link) => document.getElementById(link.id))
    .filter((el): el is HTMLElement => el !== null);

  if (!elements.length) return;

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      const first = visible[0];
      if (first?.target.id) {
        activeId.value = first.target.id;
      }
    },
    {
      rootMargin: '-96px 0px -65% 0px',
      threshold: 0,
    },
  );

  for (const el of elements) {
    observer.observe(el);
  }
}

onMounted(() => {
  nextTick(setupObserver);
});

watch(
  () => props.links,
  () => {
    nextTick(setupObserver);
  },
);

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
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
          class="-ml-px block border-l-2 py-1 pl-3 text-sm leading-snug transition-colors"
          :class="
            activeId === link.id
              ? 'border-emerald-500 font-medium text-emerald-700 dark:border-emerald-400 dark:text-emerald-400'
              : 'border-transparent text-muted hover:border-zinc-400 hover:text-default dark:hover:border-zinc-600'
          "
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>
