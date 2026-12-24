import { defineStore } from 'pinia'
import type { Address } from '~/types'
import type { UserBackend } from '~/types/backend'

/** Firestore `addresses` koleksiyonu: belge id = adres id, alan userId ile sahiplik */
type AddressDoc = Address & { userId: string }

export const useAddressStore = defineStore('addresses', () => {
  const list = ref<Address[]>([])
  let backend: UserBackend | null = null
  let uid: string | null = null

  const defaultAddress = computed(() => list.value.find((a) => a.isDefault) ?? list.value[0] ?? null)

  const load = async (b: UserBackend, userId: string | null): Promise<void> => {
    backend = markRaw(b)
    uid = userId
    list.value = userId ? (await b.listWhere<AddressDoc>('addresses', 'userId', userId)).map(({ userId: _u, ...a }) => a) : []
  }

  const save = async (addr: Address): Promise<void> => {
    if (!backend || !uid) throw new Error('Sign in to save addresses')
    const id = addr.id || `addr-${Date.now().toString(36)}`
    const makeDefault = addr.isDefault || list.value.length === 0
    if (makeDefault) {
      for (const a of list.value.filter((x) => x.isDefault && x.id !== id)) {
        a.isDefault = false
        await backend.setDoc<AddressDoc>('addresses', a.id, { ...a, userId: uid })
      }
    }
    const next: Address = { ...addr, id, isDefault: makeDefault }
    await backend.setDoc<AddressDoc>('addresses', id, { ...next, userId: uid })
    list.value = [...list.value.filter((a) => a.id !== id), next]
  }

  const remove = async (id: string): Promise<void> => {
    if (!backend) return
    await backend.deleteDoc('addresses', id)
    list.value = list.value.filter((a) => a.id !== id)
  }

  return { list, defaultAddress, load, save, remove }
})
