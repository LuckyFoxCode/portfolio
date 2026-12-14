<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const route = useRoute();
const { t, locale, setLocale } = useI18n();
const localePath = useLocalePath();

const nextLocale = computed<'en' | 'uk'>(() => (locale.value === 'en' ? 'uk' : 'en'));
const toggleLocaleLabel = computed(() =>
  locale.value === 'en' ? t('nav.switchToUk') : t('nav.switchToEn'),
);

const items = computed<NavigationMenuItem[]>(() => {
  const projectsPath = localePath('/projects');
  return [
    { label: t('nav.home'), to: localePath('/') },
    {
      label: t('nav.projects'),
      to: projectsPath,
      active: route.path === projectsPath || route.path.startsWith(`${projectsPath}/`),
    },
    { label: t('nav.about'), to: localePath('/about') },
    { label: t('nav.cv'), to: localePath('/cv') },
    { label: t('nav.contact'), to: localePath('/contact') },
  ];
});
</script>

<template>
  <UHeader
    :to="localePath('/')"
    title="LuckyFoxCode"
    class="glass-surface border-x-0 border-t-0 print:hidden"
  >
    <UNavigationMenu :items="items" />

    <template #right>
      <ClientOnly>
        <UColorModeButton class="min-h-11 min-w-11 justify-center sm:min-h-9 sm:min-w-9" />
        <template #fallback>
          <div class="size-11 sm:size-9" />
        </template>
      </ClientOnly>
      <UTooltip :text="toggleLocaleLabel">
        <UButton
          type="button"
          :aria-label="toggleLocaleLabel"
          color="neutral"
          variant="ghost"
          class="min-h-11 gap-1 px-2.5 font-mono text-xs sm:min-h-9"
          @click="setLocale(nextLocale)"
        >
          <span :class="locale === 'en' ? 'font-semibold text-default' : 'text-muted'">EN</span>
          <span
            aria-hidden="true"
            class="text-muted/60"
          >
            /
          </span>
          <span :class="locale === 'uk' ? 'font-semibold text-default' : 'text-muted'">UK</span>
        </UButton>
      </UTooltip>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
