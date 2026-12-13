<script setup lang="ts">
const { t } = useI18n();
const colorMode = useColorMode();

useHead({
  titleTemplate: (titleChunk) => (titleChunk ? `${titleChunk} · LuckyFoxCode` : 'LuckyFoxCode'),
  meta: [
    {
      key: 'theme-color-active',
      name: 'theme-color',
      content: () => (colorMode.value === 'light' ? '#ffffff' : '#09090b'),
    },
  ],
});

useSchemaOrg([
  defineWebSite({
    name: 'LuckyFoxCode',
  }),
  definePerson({
    name: () => t('person.fullName'),
    alternateName: 'LuckyFoxCode',
    jobTitle: () => t('person.jobTitle'),
    sameAs: SOCIAL_LINKS.map((item) => item.to),
  }),
]);
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
