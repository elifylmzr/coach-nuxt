import type { CheckoutStep } from '~/types'

/** Ödeme adımlarının sırayla doldurulmasını zorunlu kılar (adres → kargo → ödeme). */
export default defineNuxtRouteMiddleware((to) => {
  const step = (to.meta.checkoutStep as CheckoutStep | undefined) ?? 'address'
  if (!useCheckoutStore().canEnter(step)) return navigateTo('/checkout')
})
