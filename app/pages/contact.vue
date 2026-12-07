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
    label: 'Telegram · Dev Notes',
    handle: '@TheCodingFox',
    icon: 'i-lucide-newspaper',
    to: 'https://t.me/TheCodingFox',
  },
  {
    label: 'Twitch · Live Coding',
    handle: 'luckyfoxcode',
    icon: 'i-lucide-tv',
    to: 'https://www.twitch.tv/luckyfoxcode',
  },
];
</script>

<template>
  <UContainer class="space-y-10 py-12 md:py-16">
    <div class="max-w-2xl space-y-2">
      <h1 class="text-3xl font-bold sm:text-4xl">{{ t('contact.title') }}</h1>
      <p class="text-muted">{{ t('contact.description') }}</p>
    </div>

    <div class="grid items-start gap-6 lg:grid-cols-12">
      <div class="glass-surface rounded-2xl p-6 md:p-8 lg:col-span-7">
        <ContactForm />
      </div>

      <div class="bento-card space-y-6 p-6 md:p-8 lg:col-span-5">
        <div class="space-y-2">
          <h2 class="text-lg font-semibold">{{ t('contact.direct.title') }}</h2>
          <p class="text-sm leading-relaxed text-muted">
            {{ t('contact.direct.description') }}
          </p>
        </div>

        <div class="space-y-2.5">
          <NuxtLink
            v-for="link in directLinks"
            :key="link.label"
            :to="link.to"
            target="_blank"
            class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm transition-colors hover:border-emerald-500/45 dark:border-white/[0.08] dark:bg-zinc-950/50 dark:hover:border-emerald-400/45"
          >
            <span class="flex min-w-0 items-center gap-3 font-medium">
              <UIcon
                :name="link.icon"
                class="size-4 shrink-0 text-primary"
              />
              <span class="truncate">{{ link.label }}</span>
            </span>
            <span class="shrink-0 font-mono text-xs text-muted">{{ link.handle }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </UContainer>
</template>
