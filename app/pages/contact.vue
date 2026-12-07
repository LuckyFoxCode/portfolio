<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <UContainer class="py-16">
    <div class="mx-auto max-w-2xl space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">{{ t('contact.title') }}</h1>
        <p class="text-muted">{{ t('contact.description') }}</p>
      </div>

      <UCard>
        <ContactForm />
      </UCard>
    </div>
  </UContainer>
</template>
