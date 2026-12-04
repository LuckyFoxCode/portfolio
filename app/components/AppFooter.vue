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
    </template>
  </UFooter>
</template>
