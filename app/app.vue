<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => (titleChunk ? `${titleChunk} · LuckyFoxCode` : 'LuckyFoxCode'),
});

useSchemaOrg([
  defineWebSite({
    name: 'LuckyFoxCode',
  }),
  definePerson({
    name: 'LuckyFoxCode',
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
