<template>
  <UFooter>
    <template #left>
      <p class="text-sm text-muted">© {{ new Date().getFullYear() }} LuckyFoxCode</p>
    </template>

    <template #right>
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-github"
        to="https://github.com/LuckyFoxCode"
        target="_blank"
        aria-label="GitHub"
      />
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-newspaper"
        to="https://t.me/TheCodingFox"
        target="_blank"
        aria-label="Telegram Dev Notes"
      />
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-tv"
        to="https://www.twitch.tv/luckyfoxcode"
        target="_blank"
        aria-label="Twitch Live Coding"
      />
    </template>
  </UFooter>
</template>
