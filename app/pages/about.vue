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
  revealBatch('[data-motion="bento-card"]', { stagger: 0.08 });
  animateScrollLine('[data-motion="timeline-line"]', '[data-motion="timeline-list"]');
});

const highlights = computed(() => [
  {
    key: 'stack',
    value: t('about.bento.highlights.stack.value'),
    label: t('about.bento.highlights.stack.label'),
  },
  {
    key: 'projects',
    value: t('about.bento.highlights.projects.value'),
    label: t('about.bento.highlights.projects.label'),
  },
  {
    key: 'quality',
    value: t('about.bento.highlights.quality.value'),
    label: t('about.bento.highlights.quality.label'),
  },
]);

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

const aiWorkflowStack = ['Claude Code', 'Antigravity', 'Agent Rules & Skills'];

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
      <div class="max-w-2xl space-y-2">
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
          class="bento-card flex flex-col justify-between gap-6 p-6 md:col-span-2 md:p-8"
        >
          <div class="space-y-3">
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

          <dl
            class="grid grid-cols-1 gap-4 border-t border-zinc-200/70 pt-5 sm:grid-cols-3 dark:border-zinc-800/70"
          >
            <div
              v-for="metric in highlights"
              :key="metric.key"
              class="space-y-0.5"
            >
              <dt class="font-mono text-xs text-muted">
                {{ metric.label }}
              </dt>
              <dd
                class="text-lg font-bold tracking-tight text-emerald-700 tabular-nums sm:text-2xl dark:text-emerald-400"
              >
                {{ metric.value }}
              </dd>
            </div>
          </dl>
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
            <div class="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                class="relative flex size-2.5"
              >
                <span
                  class="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"
                />
                <span class="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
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

          <div
            data-motion="timeline-list"
            class="relative"
          >
            <span
              aria-hidden="true"
              class="pointer-events-none absolute top-2 bottom-2 left-[4px] w-[2px] rounded-full bg-zinc-200/80 dark:bg-zinc-800/80"
            />
            <span
              aria-hidden="true"
              data-motion="timeline-line"
              class="pointer-events-none absolute top-2 bottom-2 left-[4px] w-[2px] origin-top rounded-full bg-linear-to-b from-emerald-500 via-emerald-400 to-emerald-500/30"
            />
            <ol class="space-y-5 pl-6">
              <li
                v-for="item in timeline"
                :key="item.key"
                class="relative space-y-1"
              >
                <span
                  aria-hidden="true"
                  class="absolute top-1.5 -left-6 size-2.5 rounded-full border-2 border-default"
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

          <div class="space-y-2">
            <p class="font-mono text-xs text-muted">
              {{ t('about.bento.stack.aiWorkflowLabel') }}
            </p>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="item in aiWorkflowStack"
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
          class="glass-surface flex flex-col justify-between gap-6 rounded-2xl p-6 md:col-span-3 md:flex-row md:items-center md:p-8"
        >
          <h2 class="max-w-xl text-lg font-semibold sm:text-xl">
            {{ t('about.bento.cta.title') }}
          </h2>

          <div class="flex shrink-0 flex-wrap gap-3 md:justify-end">
            <UButton
              :to="localePath('/projects')"
              color="primary"
              icon="i-lucide-folder-git-2"
            >
              {{ t('about.bento.cta.projects') }}
            </UButton>
            <UButton
              :to="localePath('/cv')"
              color="neutral"
              variant="outline"
              icon="i-lucide-file-text"
            >
              {{ t('about.bento.cta.cv') }}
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
