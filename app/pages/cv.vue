<script setup lang="ts">
import { getCvPdfFilename, getCvPdfPath } from '#shared/utils/cv';

const { t, locale } = useI18n();
const localePath = useLocalePath();

usePageSeo({
  title: () => t('seo.cv.title'),
  description: () => t('seo.cv.description'),
  badge: 'CV',
});

const cvPdfPath = computed(() => getCvPdfPath(locale.value));
const cvPdfFilename = computed(() => getCvPdfFilename(locale.value));

function handlePrint() {
  if (import.meta.client) {
    window.print();
  }
}
</script>

<template>
  <UContainer class="cv-print-container space-y-6 py-8 md:py-12">
    <div
      class="glass-surface mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5 print:hidden"
    >
      <UButton
        :to="localePath('/about')"
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-arrow-left"
      >
        {{ t('cv.toolbar.back') }}
      </UButton>

      <div class="flex flex-wrap items-center gap-2">
        <UButton
          :to="cvPdfPath"
          external
          :download="cvPdfFilename"
          color="primary"
          size="sm"
          icon="i-lucide-download"
        >
          {{ t('cv.toolbar.downloadPdf') }}
        </UButton>
        <UButton
          type="button"
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-printer"
          @click="handlePrint"
        >
          {{ t('cv.toolbar.print') }}
        </UButton>
      </div>
    </div>

    <CvSheet />
  </UContainer>
</template>
