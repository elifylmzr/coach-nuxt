<script setup lang="ts">
/** Organism: “Your bag” çekmecesi — ürünler, ara toplam, kargo, toplam, ödeme/sepet butonları */
const ui = useUiStore()
const cart = useCartStore()
const router = useRouter()
// Standart kargo: £250 üzeri ücretsiz, altı £4.95 (Express API'deki shipping-methods ile aynı kural)
const shipping = computed(() => (cart.subtotal >= 25000 || cart.isEmpty ? 0 : 495))
const totals = computed(() => {
  const t = computeTotals(cart.items, null, cart.promo)
  return { ...t, shipping: shipping.value, total: t.total + shipping.value }
})
watch(() => router.currentRoute.value.path, () => { if (ui.drawer === 'miniCart') ui.closeDrawer() })
</script>

<template>
  <MoleculesDrawerShell :open="ui.drawer === 'miniCart'" :title="`Your bag (${cart.count})`" @close="ui.closeDrawer()">
    <MoleculesEmptyState v-if="cart.isEmpty" icon="bag" title="Your bag is empty" text="Discover the Tabby family and more." action-label="Shop bags" action-to="/shop/women-bags" />
    <MoleculesCartItemRow v-for="item in cart.items" v-else :key="item.variantId" :item="item" compact :max-qty="cart.maxQty" @update:quantity="(q) => cart.setQuantity(item.variantId, q)" @remove="cart.remove(item.variantId)" />
    <template v-if="!cart.isEmpty" #footer>
      <MoleculesTotalsTable :totals="totals" />
      <div class="mc__btns">
        <AtomsButton to="/checkout" block>Checkout</AtomsButton>
        <AtomsButton to="/cart" variant="secondary" block>View bag</AtomsButton>
      </div>
    </template>
  </MoleculesDrawerShell>
</template>

<style scoped>
.mc__btns { display: grid; gap: 8px; margin-top: 16px; }
</style>
