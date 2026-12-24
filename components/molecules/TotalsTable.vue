<script setup lang="ts">
/** Molecule: ara toplam / indirim / kargo / toplam tablosu */
import type { OrderTotals } from '~/types'
withDefaults(defineProps<{ totals: OrderTotals; shippingKnown?: boolean }>(), { shippingKnown: true })
</script>

<template>
  <dl class="tt">
    <div><dt>Subtotal</dt><dd>{{ formatMoney(totals.subtotal) }}</dd></div>
    <div v-if="totals.discount"><dt>Discount</dt><dd class="tt__disc">−{{ formatMoney(totals.discount) }}</dd></div>
    <div><dt>Delivery</dt><dd :class="{ tt__free: shippingKnown && !totals.shipping }">{{ shippingKnown ? (totals.shipping ? formatMoney(totals.shipping) : 'Complimentary') : 'Calculated at checkout' }}</dd></div>
    <div class="tt__total"><dt>Total</dt><dd>{{ formatMoney(totals.total) }}</dd></div>
  </dl>
</template>

<style scoped>
.tt { margin: 0; font-size: 14px; }
.tt div { display: flex; justify-content: space-between; padding: 6px 0; }
.tt dd { margin: 0; font-variant-numeric: tabular-nums; }
.tt__disc, .tt__free { color: var(--success); }
.tt__total { border-top: 1px solid var(--line); margin-top: 10px; padding-top: 14px !important; font-size: 18px; }
.tt__total dd { font-weight: 700; }
</style>
