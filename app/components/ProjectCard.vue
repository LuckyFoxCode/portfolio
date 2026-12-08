<script setup lang="ts">
interface ProjectCardItem {
  path: string;
  title: string;
  description: string;
  date: string;
  featured?: boolean;
  image?: string;
  stack?: string[];
}

const props = withDefaults(
  defineProps<{
    project: ProjectCardItem;
    to: string;
    highlighted?: boolean;
  }>(),
  {
    highlighted: false,
  },
);

const { t } = useI18n();
</script>

<template>
  <NuxtLink
    :to="props.to"
    class="group block h-full focus:outline-none"
  >
    <article
      class="bento-card-interactive flex h-full flex-col justify-between gap-5 p-5 group-focus-visible:ring-2 group-focus-visible:ring-emerald-500"
      :class="props.highlighted ? 'md:p-7' : ''"
    >
      <div class="space-y-4">
        <div
          v-if="props.project.image"
          class="overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-white/8 dark:bg-zinc-950/70 dark:p-0"
        >
          <NuxtImg
            :src="props.project.image"
            alt=""
            width="800"
            height="450"
            sizes="100vw md:50vw"
            format="webp"
            loading="lazy"
            class="w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.02] dark:rounded-none"
            :class="props.highlighted ? 'aspect-video md:aspect-[21/9]' : 'aspect-video'"
          />
        </div>

        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <UBadge
                v-if="props.project.featured"
                color="primary"
                variant="subtle"
                size="xs"
              >
                {{ t('projects.featuredBadge') }}
              </UBadge>
              <time
                :datetime="props.project.date"
                class="font-mono text-xs text-muted"
              >
                {{ props.project.date }}
              </time>
            </div>

            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
            />
          </div>

          <h3
            class="font-semibold tracking-tight transition-colors group-hover:text-primary"
            :class="props.highlighted ? 'text-xl md:text-2xl' : 'text-lg'"
          >
            {{ props.project.title }}
          </h3>

          <p class="line-clamp-2 text-sm leading-relaxed text-muted">
            {{ props.project.description }}
          </p>
        </div>
      </div>

      <div
        v-if="props.project.stack?.length"
        class="flex flex-wrap gap-1.5 pt-1"
      >
        <span
          v-for="tech in props.project.stack"
          :key="tech"
          class="tech-pill"
        >
          {{ tech }}
        </span>
      </div>
    </article>
  </NuxtLink>
</template>
