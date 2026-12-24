import { defineStore } from 'pinia'
import type { Address, CheckoutStep, Order, PaymentInfo, ShippingMethod } from '~/types'

type CheckoutAddress = Order['address']

/** Çok adımlı ödeme akışı: adres → kargo → ödeme → sipariş */
export const useCheckoutStore = defineStore('checkout', () => {
  const email = ref('')
  const address = ref<CheckoutAddress | null>(null)
  const shippingMethods = ref<ShippingMethod[]>([])
  const shippingMethodId = ref<string>('standard')
  const completed = ref<CheckoutStep[]>([])
  const lastOrderId = ref<string | null>(null)

  const shippingMethod = computed(() => shippingMethods.value.find((m) => m.id === shippingMethodId.value) ?? null)
  const canEnter = (step: CheckoutStep): boolean => {
    if (step === 'address') return true
    if (step === 'shipping') return completed.value.includes('address')
    return completed.value.includes('address') && completed.value.includes('shipping')
  }
  const complete = (step: CheckoutStep): void => { if (!completed.value.includes(step)) completed.value.push(step) }

  const setAddress = (a: Address | CheckoutAddress, mail: string): void => {
    const { firstName, lastName, line1, line2, city, postcode, country, phone } = a
    address.value = { firstName, lastName, line1, line2, city, postcode, country, phone }
    email.value = mail
    complete('address')
  }

  const loadShippingMethods = async (): Promise<void> => {
    if (!shippingMethods.value.length) shippingMethods.value = await apiFetch<ShippingMethod[]>('/shipping-methods')
  }

  /** Ödeme simülasyonu: sipariş Firestore `orders` koleksiyonuna yazılır, sepet temizlenir */
  const placeOrder = async (payment: PaymentInfo): Promise<string> => {
    const cart = useCartStore()
    const auth = useAuthStore()
    const backend = auth.backend()
    if (!backend || !address.value) throw new Error('Checkout is incomplete')
    await new Promise((r) => setTimeout(r, 900)) // ödeme sağlayıcısı gecikmesi simülasyonu
    const id = `ORD-${Date.now().toString(36).toUpperCase()}`
    const order: Order = {
      id, userId: auth.user?.uid ?? null, email: email.value, items: cart.items.map((i) => ({ ...i })),
      address: address.value, shippingMethodId: shippingMethodId.value, payment,
      totals: computeTotals(cart.items, shippingMethod.value, cart.promo), promoCode: cart.promo?.code ?? null,
      status: 'placed', createdAt: new Date().toISOString(),
    }
    await backend.setDoc('orders', id, order)
    if (import.meta.client) sessionStorage.setItem(`order-${id}`, JSON.stringify(order)) // misafir siparişini onay sayfasında göstermek için
    await cart.clear()
    lastOrderId.value = id
    completed.value = []
    return id
  }

  return { email, address, shippingMethods, shippingMethodId, shippingMethod, completed, lastOrderId, canEnter, complete, setAddress, loadShippingMethods, placeOrder }
})
