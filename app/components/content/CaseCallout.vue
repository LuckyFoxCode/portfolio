<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string;
    variant?: 'tradeoff' | 'outcome' | 'note';
  }>(),
  {
    title: undefined,
    variant: 'tradeoff',
  },
);

const variantConfig = computed(() => {
  if (props.variant === 'outcome') {
    return {
      icon: 'i-lucide-sparkles',
      border: 'border-emerald-500/35 dark:border-emerald-400/35',
      bg: 'bg-emerald-500/6 dark:bg-emerald-500/10',
      accent: 'text-emerald-700 dark:text-emerald-400',
    };
  }
  if (props.variant === 'note') {
    return {
      icon: 'i-lucide-info',
      border: 'border-zinc-300/90 dark:border-white/12',
      bg: 'bg-zinc-100/70 dark:bg-zinc-900/70',
      accent: 'text-default',
    };
  }
  return {
    icon: 'i-lucide-scale',
    border: 'border-amber-500/35 dark:border-amber-400/30',
    bg: 'bg-amber-500/6 dark:bg-amber-500/10',
    accent: 'text-amber-700 dark:text-amber-400',
  };
});
</script>

<template>
  <aside
    class="my-6 rounded-xl border p-4 sm:p-5"
    :class="[variantConfig.border, variantConfig.bg]"
  >
    <div
      v-if="props.title"
      class="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase"
      :class="variantConfig.accent"
    >
      <UIcon
        :name="variantConfig.icon"
        aria-hidden="true"
        class="size-4 shrink-0"
      />
      <span>{{ props.title }}</span>
    </div>

    <div class="text-sm leading-relaxed text-muted [&_p]:m-0 [&_strong]:text-default">
      <slot />
    </div>
  </aside>
</template>
