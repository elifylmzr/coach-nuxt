<script setup lang="ts">
/** Ödeme üst rotası (iç içe rota): adres → kargo → ödeme alt sayfalarını taşır. CSR. */
definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'] })
useSeoMeta({ title: 'Checkout', robots: 'noindex' })
const checkout = useCheckoutStore()
const { data: methods } = useAsyncData('ship-methods', async () => { await checkout.loadShippingMethods(); return checkout.shippingMethods }, { server: false })
</script>

<template>
  <div class="ck">
    <section class="ck__main"><NuxtPage /></section>
    <OrganismsCheckoutSummary :shipping-method="methods ? checkout.shippingMethod : null" :show-promo="true" />
  </div>
</template>

<style scoped>
.ck { display: grid; grid-template-columns: 1fr 400px; gap: 48px; align-items: start; }
@media (max-width: 1023px) { .ck { grid-template-columns: 1fr; } .ck > :deep(aside) { order: -1; position: static; } }
</style>
