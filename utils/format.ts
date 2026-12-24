import type { Money } from '~/types'

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })

/** 47500 → "£475.00" */
export const formatMoney = (pence: Money): string => gbp.format(pence / 100)

/** ISO tarih → "20 Dec 2026" (sunucu/istemci aynı sonucu versin diye UTC) */
export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export const discountPercent = (price: Money, compareAt: Money | null): number =>
  compareAt && compareAt > price ? Math.round((1 - price / compareAt) * 100) : 0
