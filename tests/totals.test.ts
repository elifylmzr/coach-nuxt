import { describe, it, expect } from 'vitest'
import { computeTotals } from '../utils/totals'
import type { CartItem, ShippingMethod } from '../types'

const item = (price: number, quantity: number): CartItem => ({
  productId: 'p', variantId: `v${price}`, name: 'Bag', colorName: 'Black', price, quantity, image: '', art: { shape: 'tote', color: '#000', accent: '#fff' },
})
const standard: ShippingMethod = { id: 'standard', name: 'Standard', description: '', price: 500, freeOver: 10000 }

describe('computeTotals', () => {
  it('adds delivery under the free threshold', () => {
    expect(computeTotals([item(5000, 1)], standard, null)).toEqual({ subtotal: 5000, discount: 0, shipping: 500, total: 5500 })
  })
  it('makes standard delivery free over £100', () => {
    expect(computeTotals([item(6000, 2)], standard, null).shipping).toBe(0)
  })
  it('applies a percentage promo only above its minimum spend', () => {
    const promo = { code: 'COACH15', percent: 15, minSubtotal: 30000 }
    expect(computeTotals([item(10000, 1)], null, promo).discount).toBe(0)
    expect(computeTotals([item(20000, 2)], null, promo).discount).toBe(6000)
  })
})
