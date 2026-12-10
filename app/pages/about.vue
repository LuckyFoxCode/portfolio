<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);

usePageSeo({
  title: () => t('seo.about.title'),
  description: () => t('seo.about.description'),
  badge: 'LuckyFoxCode',
});

useGsap(pageRef, () => {
  revealHero();
  revealBatch('[data-motion="bento-card"]', { stagger: 0.08 });
});

const coreStack = [
  'Vue 3',
  'Nuxt 4',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS v4',
  'Nuxt UI',
  'Pinia',
  'Vue Router',
  'HTML / CSS / SCSS',
];

const toolingStack = [
  'Zod',
  'Vitest',
  'Vite',
  'GitHub Actions CI',
  'Git & GitHub',
  'React',
  'Storybook',
  'Webflow',
];

const timeline = computed(() => [
  {
    key: 'current',
    period: t('about.bento.timeline.items.current.period'),
    role: t('about.bento.timeline.items.current.role'),
    details: t('about.bento.timeline.items.current.details'),
    points: [] as string[],
    active: true,
  },
  {
    key: 'mergeRocks',
    period: t('about.bento.timeline.items.mergeRocks.period'),
    role: t('about.bento.timeline.items.mergeRocks.role'),
    details: t('about.bento.timeline.items.mergeRocks.details'),
    points: [
      t('about.bento.timeline.items.mergeRocks.points.redesign'),
      t('about.bento.timeline.items.mergeRocks.points.spa'),
      t('about.bento.timeline.items.mergeRocks.points.workflow'),
    ],
    active: false,
  },
  {
    key: 'beetroot',
    period: t('about.bento.timeline.items.beetroot.period'),
    role: t('about.bento.timeline.items.beetroot.role'),
    details: t('about.bento.timeline.items.beetroot.details'),
    points: [] as string[],
    active: false,
  },
]);
</script>

<template>
  <div ref="pageRef">
    <UContainer class="space-y-10 py-12 md:py-16">
      <div
        data-motion="hero"
        class="max-w-2xl space-y-2"
      >
        <p class="font-mono text-xs text-emerald-700 dark:text-emerald-400">
          {{ t('person.fullName') }} · LuckyFoxCode
        </p>
        <h1 class="text-3xl font-bold sm:text-4xl">{{ t('about.title') }}</h1>
        <p class="text-muted">{{ t('about.subtitle') }}</p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <!-- Story (2 cols) -->
        <div
          data-motion="bento-card"
          class="bento-card space-y-3 p-6 md:col-span-2 md:p-8"
        >
          <p
            class="font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
          >
            {{ t('about.bento.story.eyebrow') }}
          </p>
          <h2 class="text-xl font-semibold sm:text-2xl">
            {{ t('about.bento.story.title') }}
          </h2>
          <p class="leading-relaxed text-muted">
            {{ t('about.bento.story.body') }}
          </p>
        </div>

        <!-- Availability (1 col) -->
        <div
          data-motion="bento-card"
          class="bento-card flex flex-col justify-between gap-4 p-6 md:p-8"
        >
          <div class="space-y-3">
            <p
              class="font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
            >
              {{ t('about.bento.status.eyebrow') }}
            </p>
            <div class="flex items-center gap-2">
              <span
                aria-hidden="true"
                class="size-2.5 rounded-full bg-emerald-500"
              />
              <h2 class="text-xl font-semibold">
                {{ t('about.bento.status.title') }}
              </h2>
            </div>
            <p class="text-sm leading-relaxed text-muted">
              {{ t('about.bento.status.body') }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-2">
            <span class="tech-pill">{{ t('about.bento.status.tags.remote') }}</span>
            <span class="tech-pill">{{ t('about.bento.status.tags.location') }}</span>
            <span class="tech-pill">{{ t('about.bento.status.tags.level') }}</span>
          </div>
        </div>

        <!-- Timeline (2 cols) -->
        <div
          data-motion="bento-card"
          class="bento-card space-y-5 p-6 md:col-span-2 md:p-8"
        >
          <div class="space-y-1">
            <p
              class="font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
            >
              {{ t('about.bento.timeline.eyebrow') }}
            </p>
            <h2 class="text-xl font-semibold">
              {{ t('about.bento.timeline.title') }}
            </h2>
          </div>

          <ol class="space-y-5 border-l border-zinc-200/80 pl-5 dark:border-zinc-800/80">
            <li
              v-for="item in timeline"
              :key="item.key"
              class="relative space-y-1"
            >
              <span
                aria-hidden="true"
                class="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-default"
                :class="item.active ? 'bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-600'"
              />
              <p class="font-mono text-xs text-muted">{{ item.period }}</p>
              <h3 class="text-base font-semibold">{{ item.role }}</h3>
              <p class="text-sm leading-relaxed text-muted">{{ item.details }}</p>
              <ul
                v-if="item.points.length"
                class="list-disc space-y-1.5 pt-1 pl-4 text-sm leading-relaxed text-muted marker:text-emerald-500"
              >
                <li
                  v-for="(point, index) in item.points"
                  :key="index"
                >
                  {{ point }}
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <!-- Stack (1 col) -->
        <div
          data-motion="bento-card"
          class="bento-card space-y-5 p-6 md:p-8"
        >
          <div class="space-y-1">
            <p
              class="font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
            >
              {{ t('about.bento.stack.eyebrow') }}
            </p>
            <h2 class="text-xl font-semibold">
              {{ t('about.bento.stack.title') }}
            </h2>
          </div>

          <div class="space-y-2">
            <p class="font-mono text-xs text-muted">
              {{ t('about.bento.stack.coreLabel') }}
            </p>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="item in coreStack"
                :key="item"
                class="inline-flex items-center rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                {{ item }}
              </span>
            </div>
          </div>

          <div class="space-y-2">
            <p class="font-mono text-xs text-muted">
              {{ t('about.bento.stack.toolingLabel') }}
            </p>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="item in toolingStack"
                :key="item"
                class="tech-pill"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>

        <!-- CTA (full row) -->
        <div
          data-motion="bento-card"
          class="glass-surface flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center md:col-span-3 md:p-8"
        >
          <h2 class="text-lg font-semibold sm:text-xl">
            {{ t('about.bento.cta.title') }}
          </h2>

          <div class="flex flex-wrap gap-3">
            <UButton
              :to="localePath('/projects')"
              color="primary"
              icon="i-lucide-folder-git-2"
            >
              {{ t('about.bento.cta.projects') }}
            </UButton>
            <UButton
              :to="localePath('/contact')"
              color="neutral"
              variant="outline"
              icon="i-lucide-send"
            >
              {{ t('about.bento.cta.contact') }}
            </UButton>
          </div>
        </div>
      </div>
    </UContainer>
  </div>
</template>
