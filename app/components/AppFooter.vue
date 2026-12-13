<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <UFooter>
    <template #left>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <p>© {{ new Date().getFullYear() }} {{ t('person.fullName') }} · LuckyFoxCode</p>
        <span aria-hidden="true">·</span>
        <NuxtLink
          :to="localePath('/privacy')"
          class="transition-colors hover:text-default focus-visible:rounded focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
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
          class="transition-colors hover:text-primary focus-visible:text-primary"
        />
      </UTooltip>
    </template>
  </UFooter>
</template>
