import { defineStore } from 'pinia'
import type { User } from '~/types'
import type { AuthUser, UserBackend } from '~/types/backend'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const profile = ref<User | null>(null)
  const ready = ref(false)
  let backend: UserBackend | null = null
  let resolveReady: () => void = () => {}
  const readyPromise = new Promise<void>((r) => { resolveReady = r })

  const isLoggedIn = computed(() => user.value !== null)
  const displayName = computed(() => profile.value?.firstName || user.value?.email.split('@')[0] || '')

  const need = (): UserBackend => {
    if (!backend) throw new Error('Backend not initialised')
    return backend
  }

  /** Eklenti tarafından oturum değiştiğinde çağrılır */
  const applyUser = async (u: AuthUser | null, b: UserBackend): Promise<void> => {
    backend = markRaw(b)
    user.value = u
    if (profile.value?.uid !== u?.uid) profile.value = null
    if (!u) return
    const remote = await b.getDoc<User>('users', u.uid)
    // Kayıt sırasında bu okuma, signUp belgeyi yazmadan önce boş dönebilir; dolu profili null ile ezme
    if (remote && user.value?.uid === u.uid) profile.value = remote
  }
  const markReady = (): void => { ready.value = true; resolveReady() }
  /** Middleware'ler ilk oturum kontrolü bitene kadar bekler */
  const waitUntilReady = (): Promise<void> => readyPromise

  const signIn = async (email: string, password: string): Promise<void> => {
    // Firebase oturum olayını beklemeden kullanıcıyı ata; yoksa /account middleware'i girişe geri yollayabilir
    user.value = await need().signIn(email, password)
  }

  const signUp = async (data: { email: string; password: string; firstName: string; lastName: string; marketingOptIn: boolean }): Promise<void> => {
    const b = need()
    const u = await b.signUp(data.email, data.password)
    user.value = u
    const doc: User = { uid: u.uid, email: u.email, firstName: data.firstName, lastName: data.lastName, phone: '', marketingOptIn: data.marketingOptIn, createdAt: new Date().toISOString() }
    await b.setDoc('users', u.uid, doc)
    profile.value = doc
  }

  const signOut = async (): Promise<void> => { await need().signOut() }
  const resetPassword = (email: string): Promise<void> => need().resetPassword(email)

  const updateProfile = async (patch: Partial<Omit<User, 'uid' | 'email' | 'createdAt'>>): Promise<void> => {
    if (!user.value) return
    const next: User = {
      uid: user.value.uid, email: user.value.email, firstName: '', lastName: '', phone: '', marketingOptIn: false,
      createdAt: new Date().toISOString(), ...profile.value, ...patch,
    }
    await need().setDoc('users', user.value.uid, next)
    profile.value = next
  }

  return { user, profile, ready, isLoggedIn, displayName, applyUser, markReady, waitUntilReady, signIn, signUp, signOut, resetPassword, updateProfile, backend: () => backend }
})
