<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const pageRef = ref<HTMLElement | null>(null);

usePageSeo({
  title: () => t('seo.privacy.title'),
  description: () => t('seo.privacy.description'),
  badge: 'LuckyFoxCode',
});

useGsap(pageRef, () => {
  revealBatch('[data-motion="privacy-section"]', { stagger: 0.08 });
});

const plainSections = ['dataCollected', 'purpose', 'thirdParties', 'cookies'] as const;
</script>

<template>
  <div ref="pageRef">
    <UContainer class="py-12 md:py-16">
      <div class="mx-auto max-w-3xl space-y-10">
        <header class="space-y-3">
          <h1 class="text-3xl font-bold sm:text-4xl">
            {{ t('privacy.title') }}
          </h1>
          <p class="text-muted">
            {{ t('privacy.description') }}
          </p>
        </header>

        <div class="space-y-4">
          <section
            v-for="sectionKey in plainSections"
            :key="sectionKey"
            data-motion="privacy-section"
            class="bento-card space-y-2 p-6"
          >
            <h2 class="text-lg font-semibold">
              {{ t(`privacy.sections.${sectionKey}.title`) }}
            </h2>
            <p class="text-sm leading-relaxed text-muted">
              {{ t(`privacy.sections.${sectionKey}.body`) }}
            </p>
          </section>

          <section
            data-motion="privacy-section"
            class="bento-card space-y-2 p-6"
          >
            <h2 class="text-lg font-semibold">
              {{ t('privacy.sections.rights.title') }}
            </h2>
            <i18n-t
              keypath="privacy.sections.rights.body"
              tag="p"
              class="text-sm leading-relaxed text-muted"
            >
              <template #link>
                <NuxtLink
                  :to="localePath('/contact')"
                  class="font-medium text-default underline decoration-emerald-500/60 underline-offset-4 transition-colors hover:text-primary focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  {{ t('privacy.contactLink') }}
                </NuxtLink>
              </template>
            </i18n-t>
          </section>
        </div>
      </div>
    </UContainer>
  </div>
</template>
