import { defineStore } from 'pinia'
import type { UserBackend } from '~/types/backend'

const GUEST_KEY = 'coach-guest-favorites'
interface FavoritesDoc { userId: string; productIds: string[] }

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  let backend: UserBackend | null = null
  let uid: string | null = null

  const has = (id: string): boolean => ids.value.includes(id)
  const count = computed(() => ids.value.length)

  const persist = async (): Promise<void> => {
    if (backend && uid) await backend.setDoc<FavoritesDoc>('favorites', uid, { userId: uid, productIds: ids.value })
    else localStorage.setItem(GUEST_KEY, JSON.stringify(ids.value))
  }

  const load = async (b: UserBackend, userId: string | null): Promise<void> => {
    backend = markRaw(b)
    uid = userId
    let guest: string[] = []
    try { guest = JSON.parse(localStorage.getItem(GUEST_KEY) ?? '[]') as string[] } catch { guest = [] }
    if (userId) {
      const doc = await b.getDoc<FavoritesDoc>('favorites', userId)
      ids.value = [...new Set([...(doc?.productIds ?? []), ...guest])]
      if (guest.length) { localStorage.removeItem(GUEST_KEY); await persist() }
    } else ids.value = guest
  }

  /** true döndürürse ürün favorilere eklendi */
  const toggle = async (id: string): Promise<boolean> => {
    const added = !has(id)
    ids.value = added ? [...ids.value, id] : ids.value.filter((x) => x !== id)
    await persist()
    return added
  }

  return { ids, count, has, load, toggle }
})
