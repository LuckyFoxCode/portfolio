<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();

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
  <UContainer class="py-12 md:py-16">
    <div class="max-w-2xl space-y-2">
      <h1 class="text-3xl font-bold sm:text-4xl">{{ t('projects.title') }}</h1>
      <p class="text-muted">{{ t('projects.description') }}</p>
    </div>

    <div
      v-if="projects?.length"
      class="mt-10 grid gap-5 md:grid-cols-2"
    >
      <ProjectCard
        v-for="project in projects"
        :key="project.path"
        :project="project"
        :to="localePath(`/projects/${getProjectSlug(project.path)}`)"
      />
    </div>

    <p
      v-else
      class="mt-10 text-sm text-muted"
    >
      {{ t('projects.empty') }}
    </p>
  </UContainer>
</template>
