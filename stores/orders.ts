import { defineStore } from 'pinia'
import type { Order, UserReview } from '~/types'

/** Hesap alanı: siparişler ve kullanıcının yorumları (Firestore `orders`, `reviews`) */
export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const reviews = ref<UserReview[]>([])
  const loading = ref(false)

  const fetchMine = async (): Promise<void> => {
    const auth = useAuthStore()
    const b = auth.backend()
    if (!b || !auth.user) return
    loading.value = true
    try {
      const [o, r] = await Promise.all([
        b.listWhere<Order>('orders', 'userId', auth.user.uid),
        b.listWhere<UserReview>('reviews', 'userId', auth.user.uid),
      ])
      orders.value = o.sort((a, c) => c.createdAt.localeCompare(a.createdAt))
      reviews.value = r.sort((a, c) => c.createdAt.localeCompare(a.createdAt))
    } finally { loading.value = false }
  }

  const getById = async (id: string): Promise<Order | null> => {
    const local = orders.value.find((o) => o.id === id)
    if (local) return local
    const cached = import.meta.client ? sessionStorage.getItem(`order-${id}`) : null
    if (cached) return JSON.parse(cached) as Order
    const b = useAuthStore().backend()
    return b ? b.getDoc<Order>('orders', id) : null
  }

  const addReview = async (r: Omit<UserReview, 'id' | 'createdAt' | 'userId' | 'author'>): Promise<void> => {
    const auth = useAuthStore()
    const b = auth.backend()
    if (!b || !auth.user) throw new Error('Sign in to write a review')
    const review: UserReview = { ...r, id: `rv-${Date.now().toString(36)}`, userId: auth.user.uid, author: auth.displayName, createdAt: new Date().toISOString() }
    await b.setDoc('reviews', review.id, review)
    reviews.value = [review, ...reviews.value]
  }

  const removeReview = async (id: string): Promise<void> => {
    await useAuthStore().backend()?.deleteDoc('reviews', id)
    reviews.value = reviews.value.filter((r) => r.id !== id)
  }

  return { orders, reviews, loading, fetchMine, getById, addReview, removeReview }
})
