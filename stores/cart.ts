import { defineStore } from 'pinia'
import type { Cart, CartItem, Product, ProductVariant } from '~/types'
import type { UserBackend } from '~/types/backend'
import type { PromoRule } from '~/utils/totals'

const GUEST_KEY = 'coach-guest-cart'
const MAX_QTY = 5

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const promo = ref<PromoRule | null>(null)
  const loaded = ref(false)
  let backend: UserBackend | null = null
  let uid: string | null = null

  const count = computed(() => items.value.reduce((n, i) => n + i.quantity, 0))
  const subtotal = computed(() => subtotalOf(items.value))
  const isEmpty = computed(() => items.value.length === 0)

  const persist = async (): Promise<void> => {
    const cart: Cart = { items: items.value, promoCode: promo.value?.code ?? null, updatedAt: new Date().toISOString() }
    if (backend && uid) await backend.setDoc('carts', uid, cart)
    else if (import.meta.client) localStorage.setItem(GUEST_KEY, JSON.stringify(cart))
  }

  /** Oturum açılınca misafir sepeti kullanıcının Firestore sepetiyle birleştirilir */
  const load = async (b: UserBackend, userId: string | null): Promise<void> => {
    backend = markRaw(b)
    uid = userId
    let guest: Cart | null = null
    try { guest = JSON.parse(localStorage.getItem(GUEST_KEY) ?? 'null') as Cart | null } catch { guest = null }
    if (userId) {
      const remote = await b.getDoc<Cart>('carts', userId)
      const merged = [...(remote?.items ?? [])]
      for (const g of guest?.items ?? []) {
        const hit = merged.find((m) => m.variantId === g.variantId)
        if (hit) hit.quantity = Math.min(MAX_QTY, hit.quantity + g.quantity)
        else merged.push(g)
      }
      items.value = merged
      if (guest?.items.length) { localStorage.removeItem(GUEST_KEY); await persist() }
    } else {
      items.value = guest?.items ?? []
    }
    loaded.value = true
  }

  const add = async (p: Pick<Product, 'id' | 'name' | 'price' | 'art' | 'images'>, v: ProductVariant, qty = 1): Promise<void> => {
    const hit = items.value.find((i) => i.variantId === v.id)
    if (hit) hit.quantity = Math.min(MAX_QTY, hit.quantity + qty)
    else items.value.push({ productId: p.id, variantId: v.id, name: p.name, colorName: v.colorName, price: p.price, quantity: Math.min(qty, MAX_QTY), image: v.images[0] ?? p.images[0] ?? '', art: { ...p.art, color: v.colorHex, accent: v.accentHex } })
    await persist()
  }
  const setQuantity = async (variantId: string, qty: number): Promise<void> => {
    const hit = items.value.find((i) => i.variantId === variantId)
    if (!hit) return
    if (qty <= 0) items.value = items.value.filter((i) => i.variantId !== variantId)
    else hit.quantity = Math.min(MAX_QTY, qty)
    await persist()
  }
  const remove = (variantId: string): Promise<void> => setQuantity(variantId, 0)
  const setPromo = async (rule: PromoRule | null): Promise<void> => { promo.value = rule; await persist() }
  const clear = async (): Promise<void> => { items.value = []; promo.value = null; await persist() }

  return { items, promo, loaded, count, subtotal, isEmpty, maxQty: MAX_QTY, load, add, setQuantity, remove, setPromo, clear }
})
