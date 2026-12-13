<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);

usePageSeo({
  title: () => t('seo.projects.title'),
  description: () => t('seo.projects.description'),
  badge: 'LuckyFoxCode',
});

useSpotlight(pageRef);

useGsap(pageRef, () => {
  revealBatch('[data-motion="project-card"]', { stagger: 0.08 });
});

const { data: projects } = await useAsyncData(
  () => `projects-${locale.value}`,
  () =>
    queryCollection(`projects_${locale.value}` as 'projects_en' | 'projects_uk')
      .order('date', 'DESC')
      .all(),
  { watch: [locale] },
);
</script>

<template>
  <div ref="pageRef">
    <UContainer class="py-12 md:py-16">
      <div
        data-motion="hero"
        class="max-w-2xl space-y-2"
      >
        <h1 class="text-3xl font-bold sm:text-4xl">{{ t('projects.title') }}</h1>
        <p class="text-muted">{{ t('projects.description') }}</p>
      </div>

      <div
        v-if="projects?.length"
        class="mt-10 grid gap-5 md:grid-cols-2"
      >
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.path"
          data-motion="project-card"
          :project="project"
          :to="localePath(`/projects/${getProjectSlug(project.path)}`)"
          heading-tag="h2"
          :eager="index === 0"
          :show-featured="false"
          :highlighted="index === 0 && projects.length % 2 === 1 && projects.length > 1"
          :class="
            index === 0 && projects.length % 2 === 1 && projects.length > 1 ? 'md:col-span-2' : ''
          "
        />
      </div>

      <p
        v-else
        class="mt-10 text-sm text-muted"
      >
        {{ t('projects.empty') }}
      </p>
    </UContainer>
  </div>
</template>
