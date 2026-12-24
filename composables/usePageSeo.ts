/** Herkese açık sayfalar için başlık, açıklama ve Open Graph etiketleri */
export const usePageSeo = (opts: { title: () => string; description: () => string; type?: 'website' | 'article' }) => {
  const cfg = useRuntimeConfig().public
  const route = useRoute()
  useSeoMeta({
    title: opts.title,
    description: opts.description,
    ogTitle: () => `${opts.title()} | COACH UK (demo)`,
    ogDescription: opts.description,
    ogType: opts.type ?? 'website',
    ogUrl: () => `${cfg.siteUrl}${route.path}`,
    ogImage: `${cfg.siteUrl}/og-image.svg`,
    twitterCard: 'summary_large_image',
  })
}
