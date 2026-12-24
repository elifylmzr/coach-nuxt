/** Giriş/kayıt sayfaları: kullanıcı zaten girişliyse hesabına yönlendir. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (auth.isLoggedIn) return navigateTo('/account')
})
