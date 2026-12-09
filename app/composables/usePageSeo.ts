interface PageSeoOptions {
  title: MaybeRefOrGetter<string>;
  description: MaybeRefOrGetter<string>;
  badge?: MaybeRefOrGetter<string | undefined>;
  tags?: MaybeRefOrGetter<string[] | undefined>;
  ogType?: 'website' | 'article';
}

/**
 * Configures page meta tags (`useSeoMeta`) and a dynamic OG image (`PortfolioOg`).
 */
export function usePageSeo(options: PageSeoOptions) {
  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.ogType ?? 'website',
  });

  defineOgImage('PortfolioOg', {
    title: toValue(options.title),
    description: toValue(options.description),
    badge: toValue(options.badge),
    tags: toValue(options.tags) ?? [],
  });
}
