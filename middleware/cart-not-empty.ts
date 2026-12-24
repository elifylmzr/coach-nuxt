/** Ödeme adımları: sepet boşsa sepet sayfasına dön. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await useAuthStore().waitUntilReady()
  if (useCartStore().isEmpty) {
    useToast().show('Your bag is empty')
    return navigateTo('/cart')
  }
})
