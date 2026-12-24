<script setup lang="ts">
/** Sipariş detayı — dinamik + iç içe rota (/account/orders/:id) */
import type { Order } from '~/types'
const route = useRoute()
const orders = useOrdersStore()
useSeoMeta({ title: 'Order details' })
const order = ref<Order | null>(null)
const loading = ref(true)
onMounted(async () => { order.value = await orders.getById(String(route.params.id)); loading.value = false })
const steps = ['placed', 'processing', 'shipped', 'delivered'] as const
const reached = (s: (typeof steps)[number]): boolean => !!order.value && steps.indexOf(s) <= steps.indexOf(order.value.status as (typeof steps)[number])
</script>

<template>
  <div>
    <NuxtLink to="/account/orders" class="back"><AtomsIcon name="chevron-left" :size="14" /> All orders</NuxtLink>
    <AtomsSpinner v-if="loading" />
    <MoleculesEmptyState v-else-if="!order" title="Order not found" action-label="Back to orders" action-to="/account/orders" />
    <template v-else>
      <h2>Order {{ order.id }}</h2>
      <p class="muted">Placed on {{ formatDate(order.createdAt) }}</p>
      <ol class="track">
        <li v-for="s in steps" :key="s" :class="{ on: reached(s) }"><span />{{ s }}</li>
      </ol>
      <MoleculesCartItemRow v-for="i in order.items" :key="i.variantId" :item="i" compact :editable="false" />
      <div class="grid-2 info">
        <div><h3>Delivery address</h3><address>{{ order.address.firstName }} {{ order.address.lastName }}<br>{{ order.address.line1 }}<br>{{ order.address.city }} {{ order.address.postcode }}</address></div>
        <div><h3>Summary</h3><MoleculesTotalsTable :totals="order.totals" /></div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.back { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; margin-bottom: 16px; }
.track { display: flex; list-style: none; padding: 0; margin: 24px 0; }
.track li { flex: 1; display: flex; flex-direction: column; gap: 8px; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.track span { height: 4px; background: var(--line); }
.track li.on { color: var(--ink); }
.track li.on span { background: var(--ink); }
@media (max-width: 767px) { .track { gap: 4px; } .track li { font-size: 9px; letter-spacing: 0; } }
.info { margin-top: 24px; }
.info address { font-style: normal; font-size: 14px; line-height: 1.6; }
</style>
