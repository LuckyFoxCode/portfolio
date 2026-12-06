<script setup lang="ts">
const { locale } = useI18n();
const localePath = useLocalePath();

function getProjectPath(path: string) {
  const slug = path.split('/').pop() ?? '';

  return localePath(`/projects/${slug}`);
}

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
  <UContainer class="py-16">
    <div class="space-y-2">
      <h1 class="text-3xl font-bold tracking-tight">Projects</h1>
      <p class="text-muted">Engineering case studies and selected work.</p>
    </div>

    <div
      v-if="projects?.length"
      class="mt-10 grid gap-6 md:grid-cols-2"
    >
      <NuxtLink
        v-for="project in projects"
        :key="project.path"
        :to="getProjectPath(project.path)"
        class="group block"
      >
        <UCard class="h-full transition-colors group-hover:border-primary/50">
          <div class="flex h-full flex-col justify-between gap-4">
            <NuxtImg
              v-if="project.image"
              :src="project.image"
              :alt="project.title"
              width="800"
              height="450"
              sizes="100vw md:50vw"
              format="webp"
              loading="lazy"
              class="aspect-video w-full rounded-md object-cover"
            />

            <div class="space-y-2">
              <div class="flex items-baseline justify-between gap-4">
                <h2
                  class="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary"
                >
                  {{ project.title }}
                </h2>
                <span class="font-mono text-xs text-muted">
                  {{ project.date }}
                </span>
              </div>

              <p class="line-clamp-2 text-sm text-muted">
                {{ project.description }}
              </p>
            </div>

            <div
              v-if="project.stack?.length"
              class="flex flex-wrap gap-2"
            >
              <UBadge
                v-for="tech in project.stack"
                :key="tech"
                color="neutral"
                variant="subtle"
                size="sm"
                class="font-mono"
              >
                {{ tech }}
              </UBadge>
            </div>
          </div>
        </UCard>
      </NuxtLink>
    </div>

    <p
      v-else
      class="mt-10 text-sm text-muted"
    >
      No projects found.
    </p>
  </UContainer>
</template>
