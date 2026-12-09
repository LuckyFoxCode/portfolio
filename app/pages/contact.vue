<script setup lang="ts">
const { t } = useI18n();
const pageRef = ref<HTMLElement | null>(null);

usePageSeo({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
  badge: 'LuckyFoxCode',
});

useGsap(pageRef, () => {
  revealHero();
  revealBatch('[data-motion="contact-card"]', { stagger: 0.1 });
});
</script>

<template>
  <div ref="pageRef">
    <UContainer class="space-y-10 py-12 md:py-16">
      <div
        data-motion="hero"
        class="max-w-2xl space-y-2"
      >
        <h1 class="text-3xl font-bold sm:text-4xl">{{ t('contact.title') }}</h1>
        <p class="text-muted">{{ t('contact.description') }}</p>
      </div>

      <div class="grid items-start gap-6 lg:grid-cols-12">
        <div
          data-motion="contact-card"
          class="glass-surface rounded-2xl p-6 md:p-8 lg:col-span-7"
        >
          <ContactForm />
        </div>

        <div
          data-motion="contact-card"
          class="bento-card space-y-6 p-6 md:p-8 lg:col-span-5"
        >
          <div class="space-y-2">
            <h2 class="text-lg font-semibold">{{ t('contact.direct.title') }}</h2>
            <p class="text-sm leading-relaxed text-muted">
              {{ t('contact.direct.description') }}
            </p>
          </div>

          <div class="space-y-2.5">
            <NuxtLink
              v-for="link in SOCIAL_LINKS"
              :key="link.key"
              :to="link.to"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm transition-colors hover:border-emerald-500/45 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:border-white/8 dark:bg-zinc-950/50 dark:hover:border-emerald-400/45"
            >
              <span class="flex min-w-0 items-center gap-3 font-medium">
                <UIcon
                  :name="link.icon"
                  class="size-4 shrink-0 text-primary"
                />
                <span class="truncate">{{ t(link.labelKey) }}</span>
              </span>
              <span class="min-w-0 truncate font-mono text-xs text-muted">{{ link.handle }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </UContainer>
  </div>
</template>
