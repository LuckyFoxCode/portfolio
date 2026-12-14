<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <UFooter class="print:hidden">
    <template #left>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <p>© {{ new Date().getFullYear() }} {{ t('person.fullName') }} · LuckyFoxCode</p>
        <span aria-hidden="true">·</span>
        <NuxtLink
          :to="localePath('/privacy')"
          class="inline-flex items-center py-1.5 transition-colors hover:text-default focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {{ t('nav.privacy') }}
        </NuxtLink>
      </div>
    </template>

    <template #right>
      <UTooltip
        v-for="link in SOCIAL_LINKS"
        :key="link.key"
        :text="t(link.labelKey)"
      >
        <UButton
          color="neutral"
          variant="ghost"
          :icon="link.icon"
          :to="link.to"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t(link.labelKey)"
          class="min-h-11 min-w-11 justify-center transition-colors hover:text-primary focus-visible:text-primary sm:min-h-9 sm:min-w-9"
        />
      </UTooltip>
    </template>
  </UFooter>
</template>
