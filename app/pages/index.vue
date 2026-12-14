<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);

usePageSeo({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  badge: () => t('home.eyebrow'),
  tags: ['Vue 3', 'Nuxt 4', 'TypeScript', 'Tailwind CSS'],
});

useSpotlight(pageRef);

useGsap(pageRef, () => {
  revealOnScroll('[data-motion="featured-header"]');
  revealBatch('[data-motion="featured-card"]', { stagger: 0.1 });
  revealOnScroll('[data-motion="approach-header"]');
  revealBatch('[data-motion="approach-card"]', { stagger: 0.09 });
  revealOnScroll('[data-motion="cta"]');
});

const { data: featuredProjects } = await useAsyncData(
  () => `featured-projects-${locale.value}`,
  () =>
    queryCollection(`projects_${locale.value}` as 'projects_en' | 'projects_uk')
      .where('featured', '=', true)
      .order('date', 'DESC')
      .limit(3)
      .all(),
  { watch: [locale] },
);

const approachCards = computed(() => [
  {
    key: 'ui',
    icon: 'i-lucide-layout-grid',
    metric: t('home.approach.cards.ui.metric'),
    title: t('home.approach.cards.ui.title'),
    description: t('home.approach.cards.ui.description'),
  },
  {
    key: 'types',
    icon: 'i-lucide-file-code-2',
    metric: t('home.approach.cards.types.metric'),
    title: t('home.approach.cards.types.title'),
    description: t('home.approach.cards.types.description'),
  },
  {
    key: 'growth',
    icon: 'i-lucide-git-commit-horizontal',
    metric: t('home.approach.cards.growth.metric'),
    title: t('home.approach.cards.growth.title'),
    description: t('home.approach.cards.growth.description'),
  },
]);
</script>

<template>
  <div ref="pageRef">
    <UContainer class="space-y-16 py-12 md:space-y-24 md:py-20">
      <!-- Hero (2 columns) -->
      <section class="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div
          aria-hidden="true"
          class="hero-dot-grid pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10"
        />
        <div class="space-y-6 lg:col-span-7">
          <p
            class="font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
          >
            {{ t('home.eyebrow') }}
          </p>

          <h1
            class="text-3xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-6xl dark:bg-linear-to-b dark:from-white dark:via-zinc-100 dark:to-zinc-400 dark:bg-clip-text dark:text-transparent"
          >
            {{ t('home.title') }}
          </h1>

          <p class="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {{ t('home.subtitle') }}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <UButton
              :to="localePath('/projects')"
              color="primary"
              size="lg"
              icon="i-lucide-folder-git-2"
            >
              {{ t('home.ctaPrimary') }}
            </UButton>
            <UButton
              :to="localePath('/contact')"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-send"
            >
              {{ t('home.ctaSecondary') }}
            </UButton>
            <UButton
              :to="localePath('/cv')"
              color="neutral"
              variant="ghost"
              size="lg"
              icon="i-lucide-file-text"
            >
              {{ t('home.ctaCv') }}
            </UButton>
          </div>
        </div>

        <!-- Compact Profile Bento Card -->
        <aside
          :aria-label="t('home.profileCard.statusLabel')"
          class="glass-surface space-y-5 rounded-2xl p-6 lg:col-span-5"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0 space-y-0.5">
              <p class="text-base font-semibold">
                {{ t('person.fullName') }}
              </p>
              <p class="font-mono text-xs text-muted">LuckyFoxCode</p>
            </div>
            <UBadge
              color="primary"
              variant="subtle"
              size="sm"
              class="shrink-0 font-mono"
            >
              {{ t('home.profileCard.location') }}
            </UBadge>
          </div>

          <div class="space-y-4 border-y border-zinc-200/70 py-4 dark:border-zinc-800/70">
            <div class="space-y-1">
              <p class="font-mono text-xs tracking-wider text-muted uppercase">
                {{ t('home.profileCard.statusLabel') }}
              </p>
              <div class="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  class="relative flex size-2 shrink-0"
                >
                  <span
                    class="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"
                  />
                  <span class="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <p class="text-sm font-medium">
                  {{ t('home.profileCard.statusValue') }}
                </p>
              </div>
            </div>

            <div class="space-y-1">
              <p class="font-mono text-xs tracking-wider text-muted uppercase">
                {{ t('home.profileCard.experienceLabel') }}
              </p>
              <p class="text-sm font-medium">
                {{ t('home.profileCard.experienceValue') }}
              </p>
            </div>

            <div class="space-y-1">
              <p class="font-mono text-xs tracking-wider text-muted uppercase">
                {{ t('home.profileCard.workflowLabel') }}
              </p>
              <p class="text-sm font-medium">
                {{ t('home.profileCard.workflowValue') }}
              </p>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-xs text-muted">
              {{ t('home.profileCard.linksLabel') }}
            </span>
            <div class="flex items-center gap-1.5">
              <UTooltip
                v-for="link in SOCIAL_LINKS"
                :key="link.key"
                :text="t(link.labelKey)"
              >
                <UButton
                  :to="link.to"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="neutral"
                  variant="ghost"
                  :icon="link.icon"
                  :aria-label="t(link.labelKey)"
                  class="min-h-11 min-w-11 justify-center transition-colors hover:text-primary focus-visible:text-primary sm:min-h-9 sm:min-w-9"
                />
              </UTooltip>
            </div>
          </div>
        </aside>
      </section>

      <!-- Selected Work (Bento) -->
      <section
        v-if="featuredProjects?.length"
        class="space-y-8"
      >
        <div
          data-motion="featured-header"
          class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div class="space-y-1.5">
            <h2 class="text-2xl font-semibold sm:text-3xl">
              {{ t('home.featured.title') }}
            </h2>
            <p class="text-sm text-muted sm:text-base">
              {{ t('home.featured.description') }}
            </p>
          </div>

          <UButton
            :to="localePath('/projects')"
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('home.featured.viewAll') }}
          </UButton>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <ProjectCard
            v-for="(project, index) in featuredProjects"
            :key="project.path"
            data-motion="featured-card"
            :project="project"
            :to="localePath(`/projects/${getProjectSlug(project.path)}`)"
            :highlighted="index === 0 && featuredProjects.length > 2"
            :class="index === 0 && featuredProjects.length > 2 ? 'md:col-span-2' : ''"
          />
        </div>
      </section>

      <!-- Focus Areas (Bento) -->
      <section class="space-y-8">
        <div
          data-motion="approach-header"
          class="space-y-1.5"
        >
          <h2 class="text-2xl font-semibold sm:text-3xl">
            {{ t('home.approach.title') }}
          </h2>
          <p class="text-sm text-muted sm:text-base">
            {{ t('home.approach.description') }}
          </p>
        </div>

        <div class="grid gap-4 md:grid-cols-3">
          <div
            v-for="card in approachCards"
            :key="card.key"
            data-motion="approach-card"
          >
            <div class="bento-card flex h-full flex-col gap-5 p-6">
              <div class="flex items-start justify-between gap-4">
                <div
                  class="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                >
                  <UIcon
                    :name="card.icon"
                    aria-hidden="true"
                    class="size-5"
                  />
                </div>
                <span
                  class="font-mono text-lg font-semibold tracking-tight text-emerald-700/90 tabular-nums dark:text-emerald-400/90"
                >
                  {{ card.metric }}
                </span>
              </div>

              <div class="space-y-2">
                <h3 class="text-lg font-semibold">
                  {{ card.title }}
                </h3>
                <p class="text-sm leading-relaxed text-muted">
                  {{ card.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Final CTA -->
      <section
        data-motion="cta"
        class="glass-surface rounded-2xl p-6 md:p-10"
      >
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div class="max-w-xl space-y-2">
            <h2 class="text-2xl font-semibold">
              {{ t('home.cta.title') }}
            </h2>
            <p class="text-sm leading-relaxed text-muted sm:text-base">
              {{ t('home.cta.description') }}
            </p>
          </div>

          <UButton
            :to="localePath('/contact')"
            color="primary"
            size="lg"
            trailing-icon="i-lucide-arrow-right"
            class="shrink-0 self-start md:self-auto"
          >
            {{ t('home.cta.button') }}
          </UButton>
        </div>
      </section>
    </UContainer>
  </div>
</template>
