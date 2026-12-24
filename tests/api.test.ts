import { describe, it, expect } from 'vitest'
import { listProducts, parseQuery } from '../server-api/src/query'

describe('catalog query (Express API logic)', () => {
  it('filters by category tree and paginates', () => {
    const r = listProducts(parseQuery({ category: 'women', limit: '10', page: '2' }))
    expect(r.items.length).toBeLessThanOrEqual(10)
    expect(r.pagination.page).toBe(2)
    expect(r.items.every((p) => p.categorySlug.startsWith('women'))).toBe(true)
  })
  it('sorts by price ascending', () => {
    const { items } = listProducts(parseQuery({ sort: 'price-asc', limit: '20' }))
    for (let i = 1; i < items.length; i++) expect(items[i]!.price).toBeGreaterThanOrEqual(items[i - 1]!.price)
  })
  it('rejects an unknown sort value', () => {
    expect(() => parseQuery({ sort: 'cheapest' })).toThrow()
  })
})
