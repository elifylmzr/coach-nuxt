/** Ürün listesi için filtreleme, sıralama, sayfalama ve facet hesaplama. */
import type { Product, ProductQuery, ProductListResult, SortOption, FacetValue } from '../../types/index'
import { db } from './db.js'
import { HttpError } from './http.js'

const SORTS: SortOption[] = ['featured', 'newest', 'price-asc', 'price-desc', 'rating']
const str = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined)
const num = (v: unknown, name: string): number | undefined => {
  const s = str(v)
  if (s === undefined) return undefined
  const n = Number(s)
  if (!Number.isFinite(n) || n < 0) throw new HttpError(400, 'BAD_QUERY', `"${name}" must be a non-negative number`)
  return n
}

/** Express req.query (bilinmeyen tip) → doğrulanmış ProductQuery */
export const parseQuery = (raw: Record<string, unknown>): ProductQuery => {
  const sort = str(raw.sort)
  if (sort && !SORTS.includes(sort as SortOption)) throw new HttpError(400, 'BAD_QUERY', `"sort" must be one of ${SORTS.join(', ')}`)
  const limit = num(raw.limit, 'limit') ?? 24
  if (limit > 60 || limit < 1) throw new HttpError(400, 'BAD_QUERY', '"limit" must be between 1 and 60')
  return {
    q: str(raw.q), category: str(raw.category), brand: str(raw.brand), campaign: str(raw.campaign), style: str(raw.style),
    color: str(raw.color), material: str(raw.material),
    minPrice: num(raw.minPrice, 'minPrice'), maxPrice: num(raw.maxPrice, 'maxPrice'),
    onSale: str(raw.onSale) === 'true', sort: (sort as SortOption | undefined) ?? 'featured',
    page: Math.max(1, Math.floor(num(raw.page, 'page') ?? 1)), limit,
  }
}

/** Kategori ve tüm alt kategorilerinin slug listesi */
export const categoryTree = (slug: string): string[] => {
  const kids = db.categories.filter((c) => c.parentSlug === slug).flatMap((c) => categoryTree(c.slug))
  return [slug, ...kids]
}

const matchesText = (p: Product, q: string): boolean => {
  const hay = `${p.name} ${p.brandName} ${p.material} ${p.categoryPath.join(' ')} ${p.variants.map((v) => v.colorName).join(' ')}`.toLowerCase()
  return q.toLowerCase().split(/\s+/).every((t) => hay.includes(t))
}

const facet = (items: Product[], key: (p: Product) => string[], label: (v: string) => string = (v) => v): FacetValue[] => {
  const m = new Map<string, number>()
  for (const p of items) for (const k of new Set(key(p))) m.set(k, (m.get(k) ?? 0) + 1)
  return [...m.entries()].map(([value, count]) => ({ value, label: label(value), count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

/** Renk adı "Brass/Black Pebble" → renk ailesi "Black" (renk filtresi için) */
export const colourFamily = (name: string): string => (name.split('/').pop() ?? name).trim().split(' ')[0] ?? name

export const listProducts = (q: ProductQuery): ProductListResult => {
  let items = db.products
  if (q.category) { const tree = categoryTree(q.category); items = items.filter((p) => tree.includes(p.categorySlug)) }
  if (q.brand) items = items.filter((p) => p.brandSlug === q.brand)
  if (q.campaign) items = items.filter((p) => p.campaignSlugs.includes(q.campaign as string))
  if (q.q) items = items.filter((p) => matchesText(p, q.q as string))
  // facet'ler; stil/renk/materyal/fiyat filtresinden ÖNCE hesaplanır ki seçenekler kaybolmasın
  const base = items
  if (q.style) { const tree = categoryTree(q.style); items = items.filter((p) => tree.includes(p.categorySlug)) }
  if (q.color) items = items.filter((p) => p.variants.some((v) => colourFamily(v.colorName) === q.color))
  if (q.material) items = items.filter((p) => p.material === q.material)
  if (q.minPrice !== undefined) items = items.filter((p) => p.price >= (q.minPrice as number) * 100)
  if (q.maxPrice !== undefined) items = items.filter((p) => p.price <= (q.maxPrice as number) * 100)
  if (q.onSale) items = items.filter((p) => p.compareAtPrice !== null)

  const sorted = [...items]
  switch (q.sort) {
    case 'newest': sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break
    case 'price-asc': sorted.sort((a, b) => a.price - b.price); break
    case 'price-desc': sorted.sort((a, b) => b.price - a.price); break
    case 'rating': sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount); break
    // featured: katalog sırası (orijinal mağazadaki “position” sırası; temel 16 ürün en başta)
    default: break
  }
  const limit = q.limit ?? 24
  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const page = Math.min(q.page ?? 1, totalPages)
  const prices = base.map((p) => p.price)
  return {
    items: sorted.slice((page - 1) * limit, page * limit),
    pagination: { page, limit, total, totalPages },
    facets: {
      styles: facet(base, (p) => [p.categorySlug], (v) => db.categories.find((c) => c.slug === v)?.name ?? v),
      colors: facet(base, (p) => p.variants.map((v) => colourFamily(v.colorName))),
      materials: facet(base, (p) => [p.material]),
      brands: facet(base, (p) => [p.brandSlug], (v) => db.brands.find((b) => b.slug === v)?.name ?? v),
      priceRange: { min: prices.length ? Math.min(...prices) : 0, max: prices.length ? Math.max(...prices) : 0 },
    },
  }
}
