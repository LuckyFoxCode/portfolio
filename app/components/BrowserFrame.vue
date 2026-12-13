<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string;
    glow?: boolean;
    compact?: boolean;
  }>(),
  {
    label: undefined,
    glow: false,
    compact: false,
  },
);
</script>

<template>
  <div class="relative">
    <div
      v-if="props.glow"
      aria-hidden="true"
      class="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-3xl bg-radial from-emerald-500/20 via-emerald-500/5 to-transparent blur-2xl dark:from-emerald-400/22 dark:via-emerald-500/8"
    />

    <div
      class="overflow-hidden rounded-xl border border-zinc-200/90 bg-white/90 shadow-sm dark:border-white/10 dark:bg-zinc-950/90 dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)]"
    >
      <div
        class="flex items-center gap-2 border-b border-zinc-200/80 bg-zinc-100/80 dark:border-white/8 dark:bg-zinc-900/90"
        :class="props.compact ? 'px-3 py-1.5' : 'px-4 py-2.5'"
      >
        <div
          aria-hidden="true"
          class="flex items-center gap-1.5"
        >
          <span
            class="rounded-full bg-zinc-300 dark:bg-zinc-700"
            :class="props.compact ? 'size-2' : 'size-2.5'"
          />
          <span
            class="rounded-full bg-zinc-300 dark:bg-zinc-700"
            :class="props.compact ? 'size-2' : 'size-2.5'"
          />
          <span
            class="rounded-full bg-zinc-300 dark:bg-zinc-700"
            :class="props.compact ? 'size-2' : 'size-2.5'"
          />
        </div>

        <span
          v-if="props.label"
          class="mx-auto truncate font-mono text-[11px] text-zinc-600 dark:text-zinc-400"
        >
          {{ props.label }}
        </span>
      </div>

      <div class="relative overflow-hidden bg-zinc-100/60 dark:bg-zinc-950">
        <slot />
      </div>
    </div>
  </div>
</template>
