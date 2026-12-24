<script setup lang="ts">
/** Sepet — CSR (kullanıcıya özel, SEO gerekmez). */
import type { Product } from '~/types'
useSeoMeta({ title: 'Your bag', robots: 'noindex' })
const { cart } = useCart()
const { data: recs } = useAsyncData('cart-recs', () => apiFetch<Product[]>('/recommendations', { limit: 8 }), { server: false })
</script>

<template>
  <div>
    <div class="container">
      <h1 class="page-title">Your bag <span v-if="cart.count" class="muted">({{ cart.count }})</span></h1>
      <div v-if="!cart.loaded" class="cart__loading"><AtomsSpinner /></div>
      <MoleculesEmptyState v-else-if="cart.isEmpty" icon="bag" title="Your bag is empty" text="Sign in to see items you added before, or keep shopping." action-label="Continue shopping" action-to="/" />
      <div v-else class="cart">
        <section aria-label="Items">
          <MoleculesCartItemRow v-for="i in cart.items" :key="i.variantId" :item="i" :max-qty="cart.maxQty" @update:quantity="(q) => cart.setQuantity(i.variantId, q)" @remove="cart.remove(i.variantId)" />
          <p class="cart__note muted"><AtomsIcon name="truck" :size="16" /> Complimentary standard delivery on orders over £250.</p>
        </section>
        <OrganismsCheckoutSummary :show-items="false">
          <AtomsButton to="/checkout" block size="lg">Checkout</AtomsButton>
          <AtomsButton to="/" variant="link">Continue shopping</AtomsButton>
        </OrganismsCheckoutSummary>
      </div>
    </div>
    <OrganismsProductRail v-if="recs" title="You Might Also Like" :products="recs" />
  </div>
</template>

<style scoped>
.cart { display: grid; grid-template-columns: 1fr 380px; gap: 48px; align-items: start; }
.cart__note { display: flex; gap: 8px; align-items: center; font-size: 13px; margin-top: 16px; }
.cart__loading { display: grid; place-items: center; padding: 80px; }
@media (max-width: 1023px) { .cart { grid-template-columns: 1fr; } }
</style>
