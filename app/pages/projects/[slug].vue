<script setup lang="ts">
import type { TocLink } from '~/components/CaseTableOfContents.vue';

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);

useGsap(pageRef, () => {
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

const { data: surround } = await useAsyncData(
  () => `projects-surround-${locale.value}-${slug.value}`,
  () =>
    queryCollectionItemSurroundings(
      `projects_${locale.value}` as 'projects_en' | 'projects_uk',
      `/${locale.value}/projects/${slug.value}`,
      { fields: ['title', 'description'] },
    ).order('date', 'DESC'),
  { watch: [locale, slug] },
);

const prevProject = computed(() => surround.value?.[0] ?? null);
const nextProject = computed(() => surround.value?.[1] ?? null);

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
    <ReadingProgress />

    <UContainer class="py-12 md:py-16">
      <div
        v-if="project"
        class="mx-auto max-w-5xl"
      >
        <UButton
          :to="localePath('/projects')"
          variant="ghost"
          color="neutral"
          icon="i-lucide-arrow-left"
          size="sm"
          class="mb-8 -ml-2.5 min-h-11 sm:min-h-9"
        >
          {{ t('projects.backToProjects') }}
        </UButton>

        <header class="max-w-3xl space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <time
              :datetime="project.date"
              class="font-mono text-xs text-muted"
            >
              {{ formatProjectDate(project.date, locale) }}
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
                width="1600"
                height="900"
                sizes="100vw lg:1024px"
                densities="x1 x2"
                quality="90"
                format="webp"
                loading="eager"
                fetchpriority="high"
                preload
                class="aspect-video w-full object-cover object-top"
              />
            </BrowserFrame>
          </div>
        </div>

        <details
          v-if="tocLinks.length"
          class="bento-card group mb-8 p-4 lg:hidden"
        >
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-2 font-mono text-xs tracking-wider text-muted uppercase focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none [&::-webkit-details-marker]:hidden"
          >
            <span>{{ t('projects.onThisPage') }}</span>
            <UIcon
              name="i-lucide-chevron-down"
              aria-hidden="true"
              class="size-4 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <nav
            :aria-label="t('projects.onThisPage')"
            class="mt-3 border-t border-zinc-200/80 pt-3 dark:border-white/10"
          >
            <ul class="space-y-1.5">
              <li
                v-for="link in tocLinks"
                :key="link.id"
              >
                <a
                  :href="`#${link.id}`"
                  class="block py-1 text-sm text-muted transition-colors hover:text-primary focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  {{ link.text }}
                </a>
              </li>
            </ul>
          </nav>
        </details>

        <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start lg:gap-12">
          <div class="max-w-3xl min-w-0">
            <CaseMetrics
              v-if="project.metrics?.length"
              data-motion="case-body"
              :items="project.metrics"
            />

            <article
              data-motion="case-body"
              class="space-y-4 text-base leading-relaxed break-words [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:hover:opacity-80 [&_a]:focus-visible:rounded [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-primary [&_a]:focus-visible:outline-none [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:text-default dark:[&_code]:bg-zinc-800/90 [&_h2]:mt-10 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h3]:mt-7 [&_h3]:scroll-mt-24 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-tight [&_li]:text-muted [&_p]:text-muted [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-zinc-200/80 [&_pre]:bg-zinc-950 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:text-zinc-100 dark:[&_pre]:border-white/10 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_strong]:font-semibold [&_strong]:text-default [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:text-sm [&_td]:border-b [&_td]:border-zinc-200/70 [&_td]:px-3 [&_td]:py-2 [&_td]:text-muted dark:[&_td]:border-white/10 [&_th]:border-b [&_th]:border-zinc-300/80 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-default dark:[&_th]:border-white/15 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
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

        <USeparator class="my-12" />

        <nav
          v-if="prevProject || nextProject"
          :aria-label="t('projects.title')"
          class="mb-8 grid gap-4 sm:grid-cols-2"
        >
          <NuxtLink
            v-if="prevProject"
            :to="localePath(`/projects/${getProjectSlug(prevProject.path)}`)"
            class="bento-card-interactive group flex flex-col gap-1.5 p-5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <span class="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <UIcon
                name="i-lucide-arrow-left"
                aria-hidden="true"
                class="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              {{ t('projects.previousProject') }}
            </span>
            <span class="text-base font-semibold transition-colors group-hover:text-primary">
              {{ prevProject.title }}
            </span>
          </NuxtLink>
          <div v-else />

          <NuxtLink
            v-if="nextProject"
            :to="localePath(`/projects/${getProjectSlug(nextProject.path)}`)"
            class="bento-card-interactive group flex flex-col gap-1.5 p-5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:items-end sm:text-right"
          >
            <span class="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              {{ t('projects.nextProject') }}
              <UIcon
                name="i-lucide-arrow-right"
                aria-hidden="true"
                class="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
            <span class="text-base font-semibold transition-colors group-hover:text-primary">
              {{ nextProject.title }}
            </span>
          </NuxtLink>
        </nav>

        <section class="glass-surface rounded-2xl p-6 md:p-8">
          <div class="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div class="max-w-xl space-y-1.5">
              <h2 class="text-xl font-semibold">
                {{ t('projects.ctaTitle') }}
              </h2>
              <p class="text-sm leading-relaxed text-muted">
                {{ t('projects.ctaDescription') }}
              </p>
            </div>

            <UButton
              :to="localePath('/contact')"
              color="primary"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              class="shrink-0 self-start md:self-auto"
            >
              {{ t('projects.ctaButton') }}
            </UButton>
          </div>
        </section>
      </div>
    </UContainer>
  </div>
</template>
