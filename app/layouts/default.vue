<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <div class="relative flex min-h-screen flex-col overflow-x-clip bg-default text-default">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-inverted focus:shadow-lg focus:outline-none print:hidden"
    >
      {{ t('nav.skipToContent') }}
    </a>
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-144 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(16,185,129,0.14),transparent)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(16,185,129,0.22),transparent)] print:hidden"
    />
    <div class="print:hidden">
      <AppHeader />
      <HolidayGarland />
    </div>
    <main
      id="main-content"
      tabindex="-1"
      class="page-transition-content flex-1 focus:outline-none"
    >
      <slot />
    </main>
    <div class="print:hidden">
      <AppFooter />
    </div>
  </div>
</template>
