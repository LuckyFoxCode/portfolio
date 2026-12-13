<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{
  error: NuxtError;
}>();

const { t } = useI18n();
const localePath = useLocalePath();

const statusCode = computed(() => props.error.statusCode || 500);
const isNotFound = computed(() => statusCode.value === 404);

const title = computed(() =>
  isNotFound.value ? t('error.notFound.title') : t('error.server.title'),
);

const description = computed(() =>
  isNotFound.value ? t('error.notFound.description') : t('error.server.description'),
);

useHead({
  titleTemplate: (titleChunk) => (titleChunk ? `${titleChunk} · LuckyFoxCode` : 'LuckyFoxCode'),
});

useSeoMeta({
  title,
  description,
  robots: 'noindex, nofollow',
});

function navigateAway(path: string) {
  clearError({ redirect: localePath(path) });
}

function retry() {
  clearError();
}
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <UContainer class="flex min-h-[60vh] items-center justify-center py-16 md:py-24">
        <div class="bento-card w-full max-w-lg space-y-6 p-8 text-center md:p-10">
          <div class="space-y-3">
            <UBadge
              color="primary"
              variant="subtle"
              size="lg"
              class="font-mono"
            >
              {{ statusCode }}
            </UBadge>

            <h1 class="text-2xl font-bold sm:text-3xl">
              {{ title }}
            </h1>

            <p class="text-sm leading-relaxed text-muted sm:text-base">
              {{ description }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-3">
            <UButton
              v-if="!isNotFound"
              icon="i-lucide-rotate-cw"
              @click="retry"
            >
              {{ t('error.retry') }}
            </UButton>

            <UButton
              :variant="isNotFound ? 'solid' : 'outline'"
              :color="isNotFound ? 'primary' : 'neutral'"
              icon="i-lucide-home"
              @click="navigateAway('/')"
            >
              {{ t('error.backHome') }}
            </UButton>

            <UButton
              v-if="isNotFound"
              variant="outline"
              color="neutral"
              icon="i-lucide-folder-git-2"
              @click="navigateAway('/projects')"
            >
              {{ t('error.viewProjects') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </NuxtLayout>
  </UApp>
</template>
