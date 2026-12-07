<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();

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

const profileLinks = [
  {
    label: 'GitHub',
    icon: 'i-lucide-github',
    to: 'https://github.com/LuckyFoxCode',
  },
  {
    label: 'Telegram (Dev Notes)',
    icon: 'i-lucide-newspaper',
    to: 'https://t.me/TheCodingFox',
  },
  {
    label: 'Twitch (Live Coding)',
    icon: 'i-lucide-tv',
    to: 'https://www.twitch.tv/luckyfoxcode',
  },
];

const approachCards = computed(() => [
  {
    key: 'ui',
    icon: 'i-lucide-layout-grid',
    title: t('home.approach.cards.ui.title'),
    description: t('home.approach.cards.ui.description'),
    span: '',
  },
  {
    key: 'types',
    icon: 'i-lucide-file-code-2',
    title: t('home.approach.cards.types.title'),
    description: t('home.approach.cards.types.description'),
    span: '',
  },
  {
    key: 'growth',
    icon: 'i-lucide-git-commit-horizontal',
    title: t('home.approach.cards.growth.title'),
    description: t('home.approach.cards.growth.description'),
    span: 'md:col-span-2 lg:col-span-1',
  },
]);
</script>

<template>
  <UContainer class="space-y-24 py-12 md:py-20">
    <!-- Hero (2 columns) -->
    <section class="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div
        aria-hidden="true"
        class="hero-dot-grid pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10"
      />
      <div class="space-y-6 lg:col-span-7">
        <div
          class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400"
        >
          <span class="size-1.5 rounded-full bg-emerald-500" />
          <span>{{ t('home.eyebrow') }}</span>
        </div>

        <h1 class="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl">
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
        </div>
      </div>

      <!-- Compact Profile Bento Card -->
      <aside class="glass-surface space-y-5 rounded-2xl p-6 lg:col-span-5">
        <div class="flex items-start justify-between gap-4">
          <div class="space-y-1">
            <p class="font-mono text-xs tracking-wider text-primary uppercase">
              {{ t('home.profileCard.statusLabel') }}
            </p>
            <p class="font-semibold">
              {{ t('home.profileCard.statusValue') }}
            </p>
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
            <p class="font-mono text-xs text-muted">
              {{ t('home.profileCard.focusLabel') }}
            </p>
            <p class="text-sm font-medium">
              {{ t('home.profileCard.focusValue') }}
            </p>
          </div>

          <div class="space-y-1">
            <p class="font-mono text-xs text-muted">
              {{ t('home.profileCard.experienceLabel') }}
            </p>
            <p class="text-sm font-medium">
              {{ t('home.profileCard.experienceValue') }}
            </p>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3">
          <span class="font-mono text-xs text-muted">
            {{ t('home.profileCard.linksLabel') }}
          </span>
          <div class="flex items-center gap-1.5">
            <UButton
              v-for="link in profileLinks"
              :key="link.label"
              :to="link.to"
              target="_blank"
              color="neutral"
              variant="ghost"
              size="sm"
              :icon="link.icon"
              :aria-label="link.label"
            />
          </div>
        </div>
      </aside>
    </section>

    <!-- Selected Work (Bento) -->
    <section
      v-if="featuredProjects?.length"
      class="space-y-8"
    >
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
          :project="project"
          :to="localePath(`/projects/${getProjectSlug(project.path)}`)"
          :highlighted="index === 0"
          :class="index === 0 && featuredProjects.length > 2 ? 'md:col-span-2' : ''"
        />
      </div>
    </section>

    <!-- Focus Areas (Bento) -->
    <section class="space-y-8">
      <div class="space-y-1.5">
        <h2 class="text-2xl font-semibold sm:text-3xl">
          {{ t('home.approach.title') }}
        </h2>
        <p class="text-sm text-muted sm:text-base">
          {{ t('home.approach.description') }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="card in approachCards"
          :key="card.key"
          class="bento-card space-y-3 p-6"
          :class="card.span"
        >
          <div
            class="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon
              :name="card.icon"
              class="size-5"
            />
          </div>
          <h3 class="text-lg font-semibold">
            {{ card.title }}
          </h3>
          <p class="text-sm leading-relaxed text-muted">
            {{ card.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="glass-surface rounded-2xl p-8 md:p-10">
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
</template>
