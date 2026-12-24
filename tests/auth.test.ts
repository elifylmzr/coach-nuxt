import { beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, markRaw, ref } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import type { User } from '../types'
import type { UserBackend } from '../types/backend'

// Nuxt'ın otomatik import ettiği Vue fonksiyonları
vi.stubGlobal('ref', ref)
vi.stubGlobal('computed', computed)
vi.stubGlobal('markRaw', markRaw)
const { useAuthStore } = await import('../stores/auth')

const account = { uid: 'u1', email: 'a@coach.test' }
const form = { email: account.email, password: 'x', firstName: 'Ada', lastName: 'Y', marketingOptIn: false }

const fakeBackend = (over: Partial<UserBackend> = {}): UserBackend => ({
  mode: 'firebase', onAuthChange: () => () => {}, signIn: async () => account, signUp: async () => account,
  signOut: async () => {}, resetPassword: async () => {}, getDoc: async () => null, setDoc: async () => {},
  deleteDoc: async () => {}, listWhere: async () => [], ...over,
})

describe('auth store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('keeps the new profile when the first read returns empty after sign-up', async () => {
    let finishRead: (v: null) => void = () => {}
    const b = fakeBackend({ getDoc: <T>() => new Promise<T | null>((r) => { finishRead = r }) })
    const auth = useAuthStore()
    await auth.applyUser(null, b)
    const reading = auth.applyUser(account, b) // oturum olayı, belge yazılmadan önce okur
    await auth.signUp(form)
    finishRead(null)
    await reading
    expect(auth.profile?.firstName).toBe('Ada')
  })

  it('is logged in as soon as signIn resolves', async () => {
    const auth = useAuthStore()
    await auth.applyUser(null, fakeBackend())
    await auth.signIn(account.email, 'x')
    expect(auth.isLoggedIn).toBe(true)
  })

  it('clears the profile on sign-out', async () => {
    const saved: User = { ...account, firstName: 'Ada', lastName: 'Y', phone: '', marketingOptIn: false, createdAt: '' }
    const b = fakeBackend({ getDoc: async <T>() => saved as T })
    const auth = useAuthStore()
    await auth.applyUser(account, b)
    expect(auth.displayName).toBe('Ada')
    await auth.applyUser(null, b)
    expect(auth.profile).toBeNull()
  })
})
