<script setup lang="ts">
/** Siparişlerim — liste (Firestore `orders` where userId == uid) */
useSeoMeta({ title: 'My Orders' })
const orders = useOrdersStore()
onMounted(() => { void orders.fetchMine() })
const statusTone = (s: string): 'success' | 'dark' | 'default' => (s === 'delivered' ? 'success' : s === 'placed' ? 'dark' : 'default')
</script>

<template>
  <div>
    <h2>My Orders</h2>
    <AtomsSpinner v-if="orders.loading && !orders.orders.length" />
    <MoleculesEmptyState v-else-if="!orders.orders.length" icon="bag" title="No orders yet" text="When you place an order it will appear here." action-label="Start shopping" action-to="/" />
    <ul v-else class="ol">
      <li v-for="o in orders.orders" :key="o.id">
        <NuxtLink :to="`/account/orders/${o.id}`" class="ol__row">
          <div><strong>{{ o.id }}</strong><p class="muted">{{ formatDate(o.createdAt) }} · {{ o.items.length }} item(s)</p></div>
          <AtomsBadge :tone="statusTone(o.status)">{{ o.status }}</AtomsBadge>
          <AtomsPrice :amount="o.totals.total" />
          <AtomsIcon name="chevron-right" :size="16" />
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ol { list-style: none; padding: 0; margin: 24px 0 0; }
.ol__row { display: grid; grid-template-columns: 1fr auto auto auto; gap: 24px; align-items: center; padding: 18px 0; border-bottom: 1px solid var(--line); }
.ol__row p { margin: 2px 0 0; font-size: 13px; }
.ol__row:hover strong { text-decoration: underline; }
@media (max-width: 520px) { .ol__row { grid-template-columns: 1fr auto; } .ol__row > :nth-child(2) { display: none; } }
</style>
