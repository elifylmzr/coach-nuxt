/**
 * İstemci tarafı eklenti: Firebase'i (ya da .env yoksa demo arka ucu) başlatır,
 * oturum değişikliklerini auth / cart / favorites store'larına aktarır.
 *
 * Hidrasyon uyumu: SSR ile gelen sayfada kullanıcıya özel durum, sunucu HTML'iyle
 * çakışmaması için ancak hidrasyon tamamen bittikten sonra (`app:suspense:resolve`)
 * store'lara yazılır. (`app:mounted` yeterli değil: async sayfalar Suspense ile daha geç hidrate olur.)
 */
import type { UserBackend } from '~/types/backend'
import { createDemoBackend } from '~/services/demoBackend'

export default defineNuxtPlugin(async (nuxtApp) => {
  const cfg = useRuntimeConfig().public.firebase
  // Firebase SDK yalnızca yapılandırma varsa yüklenir (demo modunda paket boyutu küçük kalır)
  const backend: UserBackend = cfg.apiKey && cfg.projectId
    ? (await import('~/services/firebaseBackend')).createFirebaseBackend({ ...cfg })
    : createDemoBackend()
  if (backend.mode === 'demo') console.info('[coach] Firebase yapılandırması yok → demo modu (localStorage)')

  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const addresses = useAddressStore()

  const afterHydration: Promise<void> = nuxtApp.isHydrating && nuxtApp.payload.serverRendered
    ? new Promise((resolve) => { nuxtApp.hook('app:suspense:resolve', () => resolve()) })
    : Promise.resolve()

  backend.onAuthChange((user) => {
    void afterHydration.then(async () => {
      try {
        await auth.applyUser(user, backend)
        await Promise.all([cart.load(backend, user?.uid ?? null), favorites.load(backend, user?.uid ?? null), addresses.load(backend, user?.uid ?? null)])
      } catch (e) {
        console.error('[coach] Kullanıcı verisi yüklenemedi', e)
      } finally {
        auth.markReady() // bağlantı hatasında da middleware'ler sonsuza dek beklemesin
      }
    })
  })

  return { provide: { backend } }
})
