<script setup lang="ts">
import { getCvPdfFilename, getCvPdfPath } from '#shared/utils/cv';

const { t, locale } = useI18n();
const localePath = useLocalePath();
const siteConfig = useSiteConfig();
const { hasEmail, getEmail } = useDirectEmail();

usePageSeo({
  title: () => t('seo.cv.title'),
  description: () => t('seo.cv.description'),
  badge: 'CV',
});

const emailAddress = ref('');

onMounted(() => {
  if (hasEmail.value) {
    emailAddress.value = getEmail();
  }
});

const cvPdfPath = computed(() => getCvPdfPath(locale.value));
const cvPdfFilename = computed(() => getCvPdfFilename(locale.value));

const portfolioUrl = computed(() => String(siteConfig.url || 'https://luckyfoxcode.dev'));
const portfolioDisplay = computed(() =>
  portfolioUrl.value.replace(/^https?:\/\//, '').replace(/\/$/, ''),
);

const githubLink = SOCIAL_LINKS.find((link) => link.key === 'github');
const linkedinLink = SOCIAL_LINKS.find((link) => link.key === 'linkedin');

const skillGroups = computed(() => [
  {
    key: 'core',
    label: t('cv.skills.coreLabel'),
    value: t('cv.skills.coreValue'),
  },
  {
    key: 'state',
    label: t('cv.skills.stateLabel'),
    value: t('cv.skills.stateValue'),
  },
  {
    key: 'tooling',
    label: t('cv.skills.toolingLabel'),
    value: t('cv.skills.toolingValue'),
  },
  {
    key: 'prior',
    label: t('cv.skills.priorLabel'),
    value: t('cv.skills.priorValue'),
  },
]);

const experiencePoints = computed(() => [
  t('cv.experience.mergeRocks.points.redesign'),
  t('cv.experience.mergeRocks.points.spa'),
  t('cv.experience.mergeRocks.points.workflow'),
]);

const projects = computed(() => [
  {
    key: 'foxSphere',
    name: t('cv.projects.foxSphere.name'),
    stack: t('cv.projects.foxSphere.stack'),
    period: t('cv.projects.foxSphere.period'),
    summary: t('cv.projects.foxSphere.summary'),
    points: [
      t('cv.projects.foxSphere.points.realtime'),
      t('cv.projects.foxSphere.points.architecture'),
    ],
    liveUrl: 'https://fox-sphere.duckdns.org',
    repoUrl: 'https://github.com/LuckyFoxCode/fox-sphere-nuxt',
  },
  {
    key: 'portfolio',
    name: t('cv.projects.portfolio.name'),
    stack: t('cv.projects.portfolio.stack'),
    period: t('cv.projects.portfolio.period'),
    summary: t('cv.projects.portfolio.summary'),
    points: [
      t('cv.projects.portfolio.points.validation'),
      t('cv.projects.portfolio.points.quality'),
    ],
    liveUrl: 'https://luckyfoxcode-portfolio.vercel.app',
    repoUrl: 'https://github.com/LuckyFoxCode/portfolio',
  },
  {
    key: 'noteFlow',
    name: t('cv.projects.noteFlow.name'),
    stack: t('cv.projects.noteFlow.stack'),
    period: t('cv.projects.noteFlow.period'),
    summary: t('cv.projects.noteFlow.summary'),
    points: [t('cv.projects.noteFlow.points.state'), t('cv.projects.noteFlow.points.analytics')],
    liveUrl: 'https://luckyfoxcode.github.io/note-flow/',
    repoUrl: 'https://github.com/LuckyFoxCode/note-flow',
  },
]);

function handlePrint() {
  if (import.meta.client) {
    window.print();
  }
}
</script>

<template>
  <UContainer class="space-y-6 py-8 md:py-12 print:m-0 print:max-w-none print:p-0">
    <!-- Screen-only action bar -->
    <div
      class="glass-surface mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5 print:hidden"
    >
      <div class="flex flex-wrap items-center gap-3">
        <UButton
          :to="localePath('/about')"
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
        >
          {{ t('cv.toolbar.back') }}
        </UButton>
        <span class="hidden font-mono text-xs text-muted sm:inline">
          {{ t('cv.toolbar.atsHint') }}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <UButton
          type="button"
          color="primary"
          size="sm"
          icon="i-lucide-printer"
          @click="handlePrint"
        >
          {{ t('cv.toolbar.print') }}
        </UButton>
        <UButton
          :to="cvPdfPath"
          external
          :download="cvPdfFilename"
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-download"
        >
          {{ t('cv.toolbar.downloadPdf') }}
        </UButton>
      </div>
    </div>

    <!-- A4 ATS-friendly CV sheet -->
    <article
      class="cv-sheet mx-auto max-w-[210mm] rounded-2xl border border-zinc-200 bg-white p-6 text-[13px] leading-[1.45] text-zinc-900 shadow-xl sm:p-10 print:text-[10pt] print:leading-[1.36]"
    >
      <!-- Header -->
      <header class="space-y-2 border-b border-zinc-300 pb-3.5">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 class="text-2xl font-bold tracking-tight text-zinc-950 print:text-[18pt]">
            {{ t('person.fullName') }}
          </h1>
          <p class="text-xs font-medium text-zinc-600 print:text-[9.5pt]">
            {{ t('cv.header.location') }}
          </p>
        </div>

        <p class="text-sm font-semibold text-emerald-800 print:text-[10.5pt]">
          {{ t('cv.header.role') }}
        </p>

        <ul
          class="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-zinc-700 print:text-[9pt]"
        >
          <li v-if="emailAddress">
            <a
              :href="`mailto:${emailAddress}`"
              class="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-800"
            >
              {{ emailAddress }}
            </a>
          </li>
          <li
            v-if="emailAddress"
            aria-hidden="true"
            class="text-zinc-400"
          >
            ·
          </li>
          <li>
            <a
              :href="portfolioUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-800"
            >
              {{ portfolioDisplay }}
            </a>
          </li>
          <template v-if="githubLink">
            <li
              aria-hidden="true"
              class="text-zinc-400"
            >
              ·
            </li>
            <li>
              <a
                :href="githubLink.to"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-800"
              >
                github.com/LuckyFoxCode
              </a>
            </li>
          </template>
          <template v-if="linkedinLink">
            <li
              aria-hidden="true"
              class="text-zinc-400"
            >
              ·
            </li>
            <li>
              <a
                :href="linkedinLink.to"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-800"
              >
                linkedin.com/in/luckyfoxcode
              </a>
            </li>
          </template>
        </ul>
      </header>

      <div class="mt-4 space-y-4 print:mt-3 print:space-y-3">
        <!-- Summary -->
        <section class="break-inside-avoid space-y-1.5">
          <h2
            class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
          >
            {{ t('cv.sections.summary') }}
          </h2>
          <p class="text-zinc-800">
            {{ t('cv.summary') }}
          </p>
        </section>

        <!-- Skills -->
        <section class="break-inside-avoid space-y-1.5">
          <h2
            class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
          >
            {{ t('cv.sections.skills') }}
          </h2>
          <ul class="space-y-1 text-zinc-800">
            <li
              v-for="group in skillGroups"
              :key="group.key"
            >
              <span class="font-semibold text-zinc-950">{{ group.label }}:</span>
              {{ group.value }}
            </li>
          </ul>
        </section>

        <!-- Commercial Experience -->
        <section class="break-inside-avoid space-y-1.5">
          <h2
            class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
          >
            {{ t('cv.sections.experience') }}
          </h2>

          <div class="space-y-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 class="font-semibold text-zinc-950">
                {{ t('cv.experience.mergeRocks.role') }} —
                {{ t('cv.experience.mergeRocks.company') }}
              </h3>
              <span class="text-xs font-medium text-zinc-600 print:text-[9pt]">
                {{ t('cv.experience.mergeRocks.period') }} ·
                {{ t('cv.experience.mergeRocks.location') }}
              </span>
            </div>

            <ul class="list-disc space-y-0.5 pl-4 text-zinc-800 marker:text-zinc-500">
              <li
                v-for="(point, index) in experiencePoints"
                :key="index"
              >
                {{ point }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Selected Projects -->
        <section class="space-y-2 print:space-y-1.5">
          <h2
            class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
          >
            {{ t('cv.sections.projects') }}
          </h2>

          <div
            v-for="project in projects"
            :key="project.key"
            class="break-inside-avoid space-y-0.5"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-x-4">
              <div class="flex flex-wrap items-baseline gap-x-2">
                <h3 class="font-semibold text-zinc-950">
                  {{ project.name }}
                </h3>
                <span class="text-xs text-zinc-600 print:text-[8.5pt]">
                  ({{ project.period }})
                </span>
              </div>

              <div class="flex items-center gap-2 text-xs print:text-[8.5pt]">
                <a
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-emerald-800 underline decoration-emerald-800/40 underline-offset-2"
                >
                  {{ t('cv.projects.links.live') }}
                </a>
                <span
                  aria-hidden="true"
                  class="text-zinc-400"
                >
                  ·
                </span>
                <a
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-emerald-800 underline decoration-emerald-800/40 underline-offset-2"
                >
                  {{ t('cv.projects.links.code') }}
                </a>
              </div>
            </div>

            <p class="font-mono text-[11px] text-zinc-600 print:text-[8.5pt]">
              {{ project.stack }}
            </p>
            <p class="text-zinc-800">
              {{ project.summary }}
            </p>
            <ul class="list-disc space-y-0.5 pl-4 text-zinc-800 marker:text-zinc-500">
              <li
                v-for="(point, index) in project.points"
                :key="index"
              >
                {{ point }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Education & Languages -->
        <div class="grid gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-6">
          <section class="break-inside-avoid space-y-1">
            <h2
              class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
            >
              {{ t('cv.sections.education') }}
            </h2>
            <p class="font-semibold text-zinc-950">
              {{ t('cv.education.beetroot.school') }}
            </p>
            <p class="text-zinc-700">
              {{ t('cv.education.beetroot.program') }} · {{ t('cv.education.beetroot.period') }}
            </p>
          </section>

          <section class="break-inside-avoid space-y-1">
            <h2
              class="border-b border-zinc-200 pb-0.5 text-xs font-bold tracking-wider text-zinc-950 uppercase print:text-[9.5pt]"
            >
              {{ t('cv.sections.languages') }}
            </h2>
            <ul class="space-y-0.5 text-zinc-800">
              <li>{{ t('cv.languages.ukrainian') }}</li>
              <li>{{ t('cv.languages.english') }}</li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  </UContainer>
</template>
