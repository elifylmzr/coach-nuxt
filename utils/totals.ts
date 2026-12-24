import type { CartItem, Money, OrderTotals, ShippingMethod } from '~/types'

export interface PromoRule { code: string; percent: number; minSubtotal: Money }

export const subtotalOf = (items: CartItem[]): Money => items.reduce((s, i) => s + i.price * i.quantity, 0)

export const shippingCost = (method: ShippingMethod | null, subtotal: Money): Money => {
  if (!method) return 0
  if (method.freeOver !== null && subtotal >= method.freeOver) return 0
  return method.price
}

/** Sepet/ödeme özeti — saf fonksiyon, birim testi tests/totals.test.ts içinde */
export const computeTotals = (items: CartItem[], method: ShippingMethod | null, promo: PromoRule | null): OrderTotals => {
  const subtotal = subtotalOf(items)
  const discount = promo && subtotal >= promo.minSubtotal ? Math.round((subtotal * promo.percent) / 100) : 0
  const shipping = shippingCost(method, subtotal - discount)
  return { subtotal, discount, shipping, total: subtotal - discount + shipping }
}
