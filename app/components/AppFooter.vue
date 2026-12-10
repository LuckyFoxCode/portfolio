<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <UFooter>
    <template #left>
      <p class="text-sm text-muted">
        © {{ new Date().getFullYear() }} {{ t('person.fullName') }} · LuckyFoxCode
      </p>
    </template>

    <template #right>
      <UButton
        v-for="link in SOCIAL_LINKS"
        :key="link.key"
        color="neutral"
        variant="ghost"
        :icon="link.icon"
        :to="link.to"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t(link.labelKey)"
      />
    </template>
  </UFooter>
</template>
