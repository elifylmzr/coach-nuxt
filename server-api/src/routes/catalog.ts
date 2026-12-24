import { Router } from 'express'
import type { Request } from 'express'
import type { SearchSuggestion, Product } from '../../../types/index'
import { db } from '../db.js'
import { send, notFound, HttpError } from '../http.js'
import { listProducts, parseQuery, categoryTree } from '../query.js'

export const catalog = Router()
const q = (req: Request): Record<string, unknown> => req.query as Record<string, unknown>
const findProduct = (id: string): Product => {
  const p = db.products.find((x) => x.id === id)
  if (!p) throw notFound('Product')
  return p
}

// 1
catalog.get('/health', (_req, res) => send(res, { status: 'up', products: db.products.length }))
// 2 — filtre / sıralama / sayfalama
catalog.get('/products', (req, res) => send(res, listProducts(parseQuery(q(req)))))
// 3
catalog.get('/products/:id', (req, res) => send(res, findProduct(req.params.id)))
// 4
catalog.get('/products/:id/related', (req, res) => {
  const p = findProduct(req.params.id)
  const related = db.products
    .filter((x) => x.id !== p.id && (x.categorySlug === p.categorySlug || x.brandSlug === p.brandSlug))
    .slice(0, 8)
  send(res, related)
})
// 5
catalog.get('/products/:id/reviews', (req, res) => {
  findProduct(req.params.id)
  send(res, db.reviews.filter((r) => r.productId === req.params.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
})
// 6
catalog.get('/categories', (_req, res) => send(res, db.categories.map((c) => ({
  ...c, productCount: db.products.filter((p) => categoryTree(c.slug).includes(p.categorySlug)).length,
}))))
// 7
catalog.get('/categories/:slug', (req, res) => {
  const c = db.categories.find((x) => x.slug === req.params.slug)
  if (!c) throw notFound('Category')
  send(res, { ...c, children: db.categories.filter((x) => x.parentSlug === c.slug), parent: db.categories.find((x) => x.slug === c.parentSlug) ?? null })
})
// 8
catalog.get('/brands', (_req, res) => send(res, db.brands.map((b) => ({ ...b, productCount: db.products.filter((p) => p.brandSlug === b.slug).length }))))
// 9
catalog.get('/brands/:slug', (req, res) => {
  const b = db.brands.find((x) => x.slug === req.params.slug)
  if (!b) throw notFound('Brand')
  send(res, b)
})
// 10
catalog.get('/campaigns', (_req, res) => send(res, db.campaigns))
// 11
catalog.get('/campaigns/:slug', (req, res) => {
  const c = db.campaigns.find((x) => x.slug === req.params.slug)
  if (!c) throw notFound('Campaign')
  send(res, c)
})
// 12
catalog.get('/banners', (_req, res) => send(res, db.banners))
// 13 — arama (filtre/sıralama/sayfalama destekli)
catalog.get('/search', (req, res) => {
  const parsed = parseQuery(q(req))
  if (!parsed.q) throw new HttpError(400, 'BAD_QUERY', '"q" is required')
  send(res, listProducts(parsed))
})
// 14
catalog.get('/search/suggestions', (req, res) => {
  const term = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : ''
  if (term.length < 2) return send(res, [] as SearchSuggestion[])
  // Her kelime ayrı aranır: "tabby 26" → "Tabby Shoulder Bag 26"
  const hit = (name: string): boolean => term.split(/\s+/).every((w) => name.toLowerCase().includes(w))
  const out: SearchSuggestion[] = [
    ...db.brands.filter((b) => hit(b.name)).map((b): SearchSuggestion => ({ type: 'brand', label: b.name, to: `/brand/${b.slug}` })),
    ...db.categories.filter((c) => hit(c.name)).map((c): SearchSuggestion => ({ type: 'category', label: `${c.name}${c.parentSlug ? ` (${c.parentSlug})` : ''}`, to: `/shop/${c.slug}` })),
    ...db.products.filter((p) => hit(p.name)).slice(0, 6).map((p): SearchSuggestion => ({ type: 'product', label: p.name, to: `/product/${p.id}` })),
  ]
  send(res, out.slice(0, 10))
})
// 15
catalog.get('/recommendations', (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? 8) || 8, 24)
  send(res, db.products.filter((p) => p.isBestSeller || p.rating >= 4.5).slice(0, limit))
})
// 16
catalog.get('/shipping-methods', (_req, res) => send(res, db.shipping))
// 17
catalog.get('/stores', (req, res) => {
  const city = typeof req.query.city === 'string' ? req.query.city.toLowerCase() : ''
  send(res, city ? db.stores.filter((s) => s.city.toLowerCase().includes(city)) : db.stores)
})
// 18
catalog.get('/faq', (_req, res) => send(res, db.faq))
// 19 — promosyon kodu doğrulama (salt okunur kural tablosu)
catalog.get('/promo/:code', (req, res) => {
  const rules: Record<string, { percent: number; minSubtotal: number; label: string }> = {
    WELCOME10: { percent: 10, minSubtotal: 0, label: '10% off your order' },
    COACH15: { percent: 15, minSubtotal: 30000, label: '15% off orders over £300' },
  }
  const rule = rules[req.params.code.toUpperCase()]
  if (!rule) throw new HttpError(404, 'PROMO_INVALID', 'This code is not valid')
  send(res, { code: req.params.code.toUpperCase(), ...rule })
})
