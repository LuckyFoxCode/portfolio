<script setup lang="ts">
export interface CaseMetricItem {
  value: string;
  label: string;
  detail?: string;
}

const props = defineProps<{
  items: CaseMetricItem[];
}>();
</script>

<template>
  <dl
    v-if="props.items?.length"
    class="mb-8 grid gap-3 sm:grid-cols-3"
  >
    <div
      v-for="(item, index) in props.items"
      :key="index"
      class="bento-card flex flex-col justify-between gap-1.5 p-4"
    >
      <dt class="font-mono text-xs font-medium text-default">
        {{ item.label }}
      </dt>
      <dd
        class="order-first text-2xl font-bold tracking-tight text-emerald-700 tabular-nums dark:text-emerald-400"
      >
        {{ item.value }}
      </dd>
      <dd
        v-if="item.detail"
        class="text-xs leading-snug text-muted"
      >
        {{ item.detail }}
      </dd>
    </div>
  </dl>
</template>
