<script setup lang="ts">
import type { TocLink } from '~/components/CaseTableOfContents.vue';

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);
const articleRef = ref<HTMLElement | null>(null);

useGsap(pageRef, () => {
  revealHero();
  revealBatch('[data-motion="case-body"]', { stagger: 0.08 });
  animateScrollScale('[data-motion="case-visual"]');
});

const slug = computed(() => String(route.params.slug));

const { data: project } = await useAsyncData(
  () => `projects-${locale.value}-${slug.value}`,
  () =>
    queryCollection(`projects_${locale.value}` as 'projects_en' | 'projects_uk')
      .path(`/${locale.value}/projects/${slug.value}`)
      .first(),
  { watch: [locale, slug] },
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: t('projects.notFound'),
    fatal: true,
  });
}

const previewLabel = computed(() => {
  const liveUrl = project.value?.liveUrl;
  if (!liveUrl) return project.value?.title;
  try {
    return new URL(liveUrl).host;
  } catch {
    return project.value?.title;
  }
});

const tocLinks = computed<TocLink[]>(() => {
  const body = project.value?.body as { toc?: { links?: TocLink[] } } | undefined;
  return body?.toc?.links ?? [];
});

usePageSeo({
  title: () => project.value?.title ?? t('seo.projects.title'),
  description: () => project.value?.description ?? '',
  badge: () => t('seo.caseStudyBadge'),
  tags: () => project.value?.stack,
  ogType: 'article',
});

useSchemaOrg([
  defineArticle({
    headline: () => project.value?.title ?? '',
    description: () => project.value?.description ?? '',
    datePublished: () => project.value?.date ?? '',
  }),
]);
</script>

<template>
  <div ref="pageRef">
    <ReadingProgress :target="articleRef" />

    <UContainer class="py-12 md:py-16">
      <div
        v-if="project"
        class="mx-auto max-w-5xl"
      >
        <UButton
          data-motion="hero"
          :to="localePath('/projects')"
          variant="ghost"
          color="neutral"
          icon="i-lucide-arrow-left"
          size="sm"
          class="mb-8 -ml-2.5"
        >
          {{ t('projects.backToProjects') }}
        </UButton>

        <header
          data-motion="hero"
          class="max-w-3xl space-y-4"
        >
          <div class="flex flex-wrap items-center gap-3">
            <time
              :datetime="project.date"
              class="font-mono text-xs text-muted"
            >
              {{ project.date }}
            </time>
          </div>

          <h1 class="text-3xl font-bold sm:text-4xl lg:text-5xl">
            {{ project.title }}
          </h1>

          <p class="text-lg text-muted">
            {{ project.description }}
          </p>

          <div
            v-if="project.stack?.length"
            class="flex flex-wrap gap-2 pt-1"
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

          <div
            v-if="project.repoUrl || project.liveUrl"
            class="flex flex-wrap gap-3 pt-2"
          >
            <UButton
              v-if="project.repoUrl"
              :to="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              color="neutral"
              icon="i-lucide-github"
              size="sm"
            >
              {{ t('projects.sourceCode') }}
            </UButton>

            <UButton
              v-if="project.liveUrl"
              :to="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              color="primary"
              icon="i-lucide-external-link"
              size="sm"
            >
              {{ t('projects.liveDemo') }}
            </UButton>
          </div>
        </header>

        <USeparator class="my-8" />

        <div
          v-if="project.image"
          data-motion="case-body"
          class="mb-10"
        >
          <div data-motion="case-visual">
            <BrowserFrame
              :label="previewLabel"
              glow
            >
              <NuxtImg
                :src="project.image"
                :alt="project.title"
                width="1200"
                height="675"
                sizes="100vw lg:1024px"
                format="webp"
                class="aspect-video w-full object-cover"
              />
            </BrowserFrame>
          </div>
        </div>

        <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start lg:gap-12">
          <div class="max-w-3xl">
            <CaseMetrics
              v-if="project.metrics?.length"
              data-motion="case-body"
              :items="project.metrics"
            />

            <article
              ref="articleRef"
              data-motion="case-body"
              class="space-y-4 text-base leading-relaxed [&_h2]:mt-10 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_li]:text-muted [&_p]:text-muted [&_strong]:font-semibold [&_strong]:text-default [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
            >
              <ContentRenderer :value="project" />
            </article>
          </div>

          <aside
            v-if="tocLinks.length"
            class="sticky top-24 hidden lg:block"
          >
            <CaseTableOfContents
              :links="tocLinks"
              :title="t('projects.onThisPage')"
            />
          </aside>
        </div>
      </div>
    </UContainer>
  </div>
</template>
