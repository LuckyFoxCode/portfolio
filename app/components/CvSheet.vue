<script setup lang="ts">
interface CvContactLink {
  key: string;
  label: string;
  href: string;
  external: boolean;
}

const { t } = useI18n();
const siteConfig = useSiteConfig();
const { hasEmail, getEmail } = useDirectEmail();

const emailAddress = ref('');

onMounted(() => {
  if (hasEmail.value) {
    emailAddress.value = getEmail();
  }
});

const PUBLIC_PORTFOLIO_URL = 'https://luckyfoxcode-portfolio.vercel.app';

const portfolioUrl = computed(() => {
  const configured = String(siteConfig.url || '').trim();
  if (!configured || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(configured)) {
    return PUBLIC_PORTFOLIO_URL;
  }
  return configured;
});
const portfolioDisplay = computed(() =>
  portfolioUrl.value.replace(/^https?:\/\//, '').replace(/\/$/, ''),
);

const githubLink = SOCIAL_LINKS.find((link) => link.key === 'github');
const linkedinLink = SOCIAL_LINKS.find((link) => link.key === 'linkedin');

const contactLinks = computed<CvContactLink[]>(() => {
  const links: CvContactLink[] = [];

  if (emailAddress.value) {
    links.push({
      key: 'email',
      label: emailAddress.value,
      href: `mailto:${emailAddress.value}`,
      external: false,
    });
  }

  links.push({
    key: 'portfolio',
    label: portfolioDisplay.value,
    href: portfolioUrl.value,
    external: true,
  });

  if (githubLink) {
    links.push({
      key: 'github',
      label: 'github.com/LuckyFoxCode',
      href: githubLink.to,
      external: true,
    });
  }

  if (linkedinLink) {
    links.push({
      key: 'linkedin',
      label: 'linkedin.com/in/luckyfoxcode',
      href: linkedinLink.to,
      external: true,
    });
  }

  return links;
});

const skillGroups = computed(() => [
  { key: 'core', label: t('cv.skills.coreLabel'), value: t('cv.skills.coreValue') },
  { key: 'state', label: t('cv.skills.stateLabel'), value: t('cv.skills.stateValue') },
  { key: 'tooling', label: t('cv.skills.toolingLabel'), value: t('cv.skills.toolingValue') },
  { key: 'prior', label: t('cv.skills.priorLabel'), value: t('cv.skills.priorValue') },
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
</script>

<template>
  <article
    class="cv-sheet mx-auto max-w-[210mm] rounded-2xl border border-zinc-200 bg-white p-6 text-[13px] leading-[1.45] text-zinc-900 shadow-xl sm:p-10 print:text-[10pt] print:leading-[1.38]"
  >
    <header class="space-y-2 border-b border-zinc-300 pb-3.5 print:pb-3">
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
        class="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-[11px] text-zinc-700 print:text-[8.5pt]"
      >
        <li
          v-for="(item, index) in contactLinks"
          :key="item.key"
          class="inline-flex items-center gap-2 whitespace-nowrap"
        >
          <span
            v-if="index > 0"
            aria-hidden="true"
            class="text-zinc-400"
          >
            ·
          </span>
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-800"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </header>

    <div class="mt-4 space-y-4 print:mt-3 print:space-y-5">
      <section class="break-inside-avoid space-y-1.5">
        <h2 class="cv-section-title">{{ t('cv.sections.summary') }}</h2>
        <p class="text-zinc-800">{{ t('cv.summary') }}</p>
      </section>

      <section class="break-inside-avoid space-y-1.5">
        <h2 class="cv-section-title">{{ t('cv.sections.skills') }}</h2>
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

      <section class="break-inside-avoid space-y-1.5">
        <h2 class="cv-section-title">{{ t('cv.sections.experience') }}</h2>
        <div class="space-y-1">
          <div class="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 class="font-semibold text-zinc-950">
              {{ t('cv.experience.mergeRocks.role') }} — {{ t('cv.experience.mergeRocks.company') }}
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

      <section class="space-y-2 print:space-y-3">
        <h2 class="cv-section-title">{{ t('cv.sections.projects') }}</h2>

        <div
          v-for="project in projects"
          :key="project.key"
          class="break-inside-avoid space-y-0.5"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-x-4">
            <div class="flex flex-wrap items-baseline gap-x-2">
              <h3 class="font-semibold text-zinc-950">{{ project.name }}</h3>
              <span class="text-xs text-zinc-600 print:text-[8.5pt]">({{ project.period }})</span>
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

          <p class="font-mono text-[11px] text-zinc-600 print:text-[8.5pt]">{{ project.stack }}</p>
          <p class="text-zinc-800">{{ project.summary }}</p>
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

      <div class="grid gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-6">
        <section class="break-inside-avoid space-y-1">
          <h2 class="cv-section-title">{{ t('cv.sections.education') }}</h2>
          <p class="font-semibold text-zinc-950">{{ t('cv.education.beetroot.school') }}</p>
          <p class="text-zinc-700">
            {{ t('cv.education.beetroot.program') }} · {{ t('cv.education.beetroot.period') }}
          </p>
        </section>

        <section class="break-inside-avoid space-y-1">
          <h2 class="cv-section-title">{{ t('cv.sections.languages') }}</h2>
          <ul class="space-y-0.5 text-zinc-800">
            <li>{{ t('cv.languages.ukrainian') }}</li>
            <li>{{ t('cv.languages.english') }}</li>
          </ul>
        </section>
      </div>
    </div>
  </article>
</template>
