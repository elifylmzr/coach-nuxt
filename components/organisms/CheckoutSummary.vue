<script setup lang="ts">
/** Organism: sipariş özeti (sepet ve ödeme sayfalarında) */
import type { ShippingMethod } from '~/types'
const props = withDefaults(defineProps<{ shippingMethod?: ShippingMethod | null; showItems?: boolean; showPromo?: boolean }>(), { shippingMethod: null, showItems: true, showPromo: true })
const { cart, applyPromo } = useCart()
const applying = ref(false)
const totals = computed(() => computeTotals(cart.items, props.shippingMethod, cart.promo))
const apply = async (code: string): Promise<void> => { applying.value = true; await applyPromo(code); applying.value = false }
</script>

<template>
  <aside class="cs" aria-label="Order summary">
    <h2 class="cs__title">Order Summary</h2>
    <div v-if="showItems" class="cs__items">
      <MoleculesCartItemRow v-for="i in cart.items" :key="i.variantId" :item="i" compact :editable="false" />
    </div>
    <MoleculesPromoCodeForm v-if="showPromo" :applied="cart.promo?.code ?? null" :loading="applying" @apply="apply" @remove="cart.setPromo(null)" />
    <MoleculesTotalsTable :totals="totals" :shipping-known="!!shippingMethod" />
    <slot />
    <p class="cs__note muted">Payments are simulated. No card is charged.</p>
  </aside>
</template>

<style scoped>
.cs { background: var(--sand); padding: 24px; display: flex; flex-direction: column; gap: 16px; position: sticky; top: calc(var(--header-h) + 60px); }
.cs__title { font-family: var(--sans); font-size: 14px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; margin: 0; }
.cs__items { max-height: 320px; overflow: auto; }
.cs__note { font-size: 12px; margin: 0; }
</style>
