import type { Product, ProductVariant } from '~/types'
import type { PromoRule } from '~/utils/totals'

/** Sepet işlemleri + arayüz geri bildirimi (mini sepeti açma, toast) */
export const useCart = () => {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  const addToCart = async (p: Product, variant: ProductVariant | undefined, qty = 1): Promise<void> => {
    const v = variant ?? p.variants[0]
    if (!v) return
    if (!v.inStock) { toast.error(`${v.colorName} is out of stock`); return }
    await cart.add(p, v, qty)
    ui.openDrawer('miniCart')
    toast.show('Added to your bag')
  }

  const applyPromo = async (code: string): Promise<boolean> => {
    try {
      const rule = await apiFetch<PromoRule & { label: string }>(`/promo/${encodeURIComponent(code.trim())}`)
      if (cart.subtotal < rule.minSubtotal) { toast.error(`${rule.code} needs a minimum spend of ${formatMoney(rule.minSubtotal)}`); return false }
      await cart.setPromo({ code: rule.code, percent: rule.percent, minSubtotal: rule.minSubtotal })
      toast.success(`${rule.code} applied: ${rule.label}`)
      return true
    } catch { toast.error('This promo code is not valid'); return false }
  }

  const totals = computed(() => computeTotals(cart.items, null, cart.promo))
  return { cart, addToCart, applyPromo, totals }
}
