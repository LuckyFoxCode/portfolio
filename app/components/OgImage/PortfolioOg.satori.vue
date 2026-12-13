<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    description?: string;
    badge?: string;
    tags?: string[];
  }>(),
  {
    description: '',
    badge: 'Portfolio',
    tags: () => [],
  },
);

const siteConfig = useSiteConfig();

const siteHost = computed(() => {
  const url = siteConfig.url;
  if (!url) return 'LuckyFoxCode';
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, '');
  }
});
</script>

<template>
  <div
    class="flex h-full w-full flex-col justify-between p-14"
    style="
      background: linear-gradient(135deg, #09090b 0%, #0f172a 60%, #064e3b 100%);
      color: #fafafa;
    "
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold"
          style="background-color: #10b981; color: #09090b"
        >
          LF
        </div>
        <span
          class="text-2xl font-semibold tracking-tight"
          style="color: #f4f4f5"
        >
          LuckyFoxCode
        </span>
      </div>

      <span
        v-if="badge"
        class="rounded-full px-4 py-1.5 text-lg font-medium"
        style="
          background-color: rgba(16, 185, 129, 0.14);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #34d399;
        "
      >
        {{ badge }}
      </span>
    </div>

    <div class="flex flex-col gap-5">
      <h1
        class="text-5xl leading-tight font-bold tracking-tight"
        style="color: #ffffff"
      >
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="max-w-4xl text-2xl leading-snug"
        style="color: #a1a1aa"
      >
        {{ description }}
      </p>
    </div>

    <div class="flex items-center justify-between">
      <div class="flex flex-wrap gap-2.5">
        <span
          v-for="tag in tags.slice(0, 4)"
          :key="tag"
          class="rounded-lg px-3.5 py-1.5 text-lg font-medium"
          style="
            background-color: rgba(39, 39, 42, 0.9);
            border: 1px solid rgba(63, 63, 70, 0.9);
            color: #e4e4e7;
          "
        >
          {{ tag }}
        </span>
      </div>
      <span
        class="text-lg font-medium"
        style="color: #34d399"
      >
        {{ siteHost }}
      </span>
    </div>
  </div>
</template>
