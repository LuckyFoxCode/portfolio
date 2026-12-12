<script setup lang="ts">
import type { NavigationMenuItem, DropdownMenuItem } from '@nuxt/ui';

const route = useRoute();
const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();

const localeItems = computed<DropdownMenuItem[]>(() =>
  locales.value.map((loc) => ({ label: loc.name, onSelect: () => setLocale(loc.code) })),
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
    { label: t('nav.contact'), to: localePath('/contact') },
  ];
});
</script>

<template>
  <UHeader
    :to="localePath('/')"
    title="LuckyFoxCode"
    class="glass-surface border-x-0 border-t-0"
  >
    <UNavigationMenu :items="items" />

    <template #right>
      <ClientOnly>
        <UColorModeButton />
        <template #fallback>
          <div class="size-8" />
        </template>
      </ClientOnly>
      <UDropdownMenu :items="localeItems">
        <UButton
          icon="i-lucide-globe"
          :label="locale.toUpperCase()"
          :aria-label="t('nav.changeLanguage')"
          color="neutral"
          variant="ghost"
        />
      </UDropdownMenu>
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
