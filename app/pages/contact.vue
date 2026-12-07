<script setup lang="ts">
const { t } = useI18n();

const directLinks = [
  {
    label: 'GitHub',
    handle: '@LuckyFoxCode',
    icon: 'i-lucide-github',
    to: 'https://github.com/LuckyFoxCode',
  },
  {
    label: 'Telegram (Dev Notes)',
    handle: '@TheCodingFox',
    icon: 'i-lucide-newspaper',
    to: 'https://t.me/TheCodingFox',
  },
  {
    label: 'Twitch (Live Coding)',
    handle: 'luckyfoxcode',
    icon: 'i-lucide-tv',
    to: 'https://www.twitch.tv/luckyfoxcode',
  },
];
</script>

<template>
  <UContainer class="py-12 md:py-16">
    <div class="mx-auto max-w-3xl space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold sm:text-4xl">{{ t('contact.title') }}</h1>
        <p class="text-muted">{{ t('contact.description') }}</p>
      </div>

      <div class="grid gap-6 md:grid-cols-5">
        <div class="glass-surface rounded-2xl p-6 md:col-span-3">
          <ContactForm />
        </div>

        <div class="bento-card flex flex-col justify-between gap-6 p-6 md:col-span-2">
          <div class="space-y-2">
            <h2 class="text-lg font-semibold">{{ t('contact.direct.title') }}</h2>
            <p class="text-sm leading-relaxed text-muted">
              {{ t('contact.direct.description') }}
            </p>
          </div>

          <div class="space-y-2">
            <NuxtLink
              v-for="link in directLinks"
              :key="link.label"
              :to="link.to"
              target="_blank"
              class="flex items-center justify-between rounded-xl border border-zinc-200/70 bg-default/60 px-4 py-3 text-sm transition-colors hover:border-emerald-500/40 dark:border-zinc-800/70"
            >
              <span class="flex items-center gap-3 font-medium">
                <UIcon
                  :name="link.icon"
                  class="size-4 text-primary"
                />
                {{ link.label }}
              </span>
              <span class="font-mono text-xs text-muted">{{ link.handle }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </UContainer>
</template>
