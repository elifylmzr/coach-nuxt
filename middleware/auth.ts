/** Giriş zorunlu sayfalar (hesap). Giriş yoksa /login'e yönlendirir ve dönüş adresini saklar. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isLoggedIn) {
    useUiStore().afterLoginRedirect = to.fullPath
    return navigateTo('/login')
  }
})
