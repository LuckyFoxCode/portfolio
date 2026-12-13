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
    headingTag?: 'h2' | 'h3';
    eager?: boolean;
    showFeatured?: boolean;
  }>(),
  {
    highlighted: false,
    headingTag: 'h3',
    eager: false,
    showFeatured: true,
  },
);

const MAX_VISIBLE_TAGS = 5;

const { t, locale } = useI18n();

const visibleStack = computed(() => props.project.stack?.slice(0, MAX_VISIBLE_TAGS) ?? []);
const extraStackCount = computed(() =>
  Math.max(0, (props.project.stack?.length ?? 0) - MAX_VISIBLE_TAGS),
);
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
        <BrowserFrame
          v-if="props.project.image"
          compact
        >
          <NuxtImg
            :src="props.project.image"
            alt=""
            :width="props.highlighted ? 1600 : 960"
            :height="props.highlighted ? 900 : 540"
            :sizes="props.highlighted ? '100vw lg:1280px' : '100vw md:640px'"
            densities="x1 x2"
            quality="90"
            format="webp"
            :loading="props.eager ? 'eager' : 'lazy'"
            :fetchpriority="props.eager ? 'high' : undefined"
            class="w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            :class="props.highlighted ? 'aspect-video md:aspect-[21/9]' : 'aspect-video'"
          />
        </BrowserFrame>

        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <UBadge
                v-if="props.showFeatured && props.project.featured"
                color="primary"
                variant="subtle"
                size="md"
              >
                {{ t('projects.featuredBadge') }}
              </UBadge>
              <time
                :datetime="props.project.date"
                class="font-mono text-xs text-muted"
              >
                {{ formatProjectDate(props.project.date, locale) }}
              </time>
            </div>

            <UIcon
              name="i-lucide-arrow-up-right"
              aria-hidden="true"
              class="size-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
            />
          </div>

          <component
            :is="props.headingTag"
            class="font-semibold tracking-tight transition-colors group-hover:text-primary"
            :class="props.highlighted ? 'text-xl md:text-2xl' : 'text-lg'"
          >
            {{ props.project.title }}
          </component>

          <p class="line-clamp-2 text-sm leading-relaxed text-muted">
            {{ props.project.description }}
          </p>
        </div>
      </div>

      <div
        v-if="visibleStack.length"
        class="flex flex-wrap gap-1.5 pt-1"
      >
        <span
          v-for="tech in visibleStack"
          :key="tech"
          class="tech-pill"
        >
          {{ tech }}
        </span>
        <span
          v-if="extraStackCount > 0"
          class="tech-pill text-zinc-600 dark:text-zinc-400"
        >
          +{{ extraStackCount }}
        </span>
      </div>
    </article>
  </NuxtLink>
</template>
