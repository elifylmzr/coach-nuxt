import type { ProductListResult, ProductQuery, SortOption } from '~/types'

/**
 * Listeleme sayfaları (kategori, marka, kampanya, arama) için ortak veri çekme.
 * Filtreler URL query'sinde tutulur → paylaşılabilir linkler + SSR uyumu.
 */
export const useProducts = (key: string, fixed: () => ProductQuery, endpoint: '/products' | '/search' = '/products') => {
  const route = useRoute()
  const str = (v: unknown): string | undefined => (typeof v === 'string' && v !== '' ? v : undefined)
  const query = computed<ProductQuery>(() => ({
    style: str(route.query.style), brand: str(route.query.brand),
    color: str(route.query.color), material: str(route.query.material),
    minPrice: str(route.query.minPrice) ? Number(route.query.minPrice) : undefined,
    maxPrice: str(route.query.maxPrice) ? Number(route.query.maxPrice) : undefined,
    onSale: route.query.onSale === 'true' || undefined,
    sort: (str(route.query.sort) as SortOption | undefined) ?? 'featured',
    page: Number(route.query.page ?? 1) || 1, limit: 24, ...fixed(),
  }))

  const { data, status, error, refresh } = useAsyncData<ProductListResult>(
    () => `${key}:${JSON.stringify(query.value)}`,
    () => apiFetch<ProductListResult>(endpoint, { ...query.value }),
    { watch: [query] },
  )

  const setFilter = async (patch: Record<string, string | undefined>): Promise<void> => {
    await navigateTo({ query: { ...route.query, ...patch, page: patch.page ?? undefined } })
  }
  const clearFilters = async (): Promise<void> => { await navigateTo({ query: route.query.q ? { q: route.query.q } : {} }) }
  const activeFilterCount = computed(() => ['style', 'brand', 'color', 'material', 'minPrice', 'onSale'].filter((k) => route.query[k]).length)

  return { data, status, error, refresh, query, setFilter, clearFilters, activeFilterCount }
}
