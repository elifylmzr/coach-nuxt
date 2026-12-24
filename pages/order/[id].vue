<script setup lang="ts">
/** Sipariş onayı — CSR, dinamik rota */
import type { Order, ShippingMethod } from '~/types'
const route = useRoute()
const orders = useOrdersStore()
const auth = useAuthStore()
useSeoMeta({ title: 'Order confirmation', robots: 'noindex' })
const { data: order, status } = useAsyncData(`order:${String(route.params.id)}`, async () => {
  await auth.waitUntilReady()
  return orders.getById(String(route.params.id))
}, { server: false })
const { data: methods } = useAsyncData('ship-methods-order', () => apiFetch<ShippingMethod[]>('/shipping-methods'), { server: false })
const method = computed(() => methods.value?.find((m) => m.id === order.value?.shippingMethodId))
</script>

<template>
  <div class="container oc">
    <div v-if="status === 'pending' || status === 'idle'" class="oc__loading"><AtomsSpinner /></div>
    <MoleculesEmptyState v-else-if="!order" icon="info" title="Order not found" text="Sign in to see your orders." action-label="My orders" action-to="/account/orders" />
    <template v-else>
      <div class="oc__head">
        <AtomsIcon name="check" :size="40" />
        <p class="eyebrow">Thank you</p>
        <h1>Your order is confirmed</h1>
        <p>Order <strong>{{ order.id }}</strong> · a confirmation would be sent to <strong>{{ order.email }}</strong> (simulated).</p>
      </div>
      <div class="oc__grid">
        <section>
          <h2 class="oc__h">Items</h2>
          <MoleculesCartItemRow v-for="i in order.items" :key="i.variantId" :item="i" compact :editable="false" />
        </section>
        <section class="oc__side">
          <h2 class="oc__h">Delivery</h2>
          <address>{{ order.address.firstName }} {{ order.address.lastName }}<br>{{ order.address.line1 }}<br>{{ order.address.city }} {{ order.address.postcode }}</address>
          <p class="muted">{{ method?.name }} — {{ method?.description }}</p>
          <h2 class="oc__h">Payment</h2>
          <p>{{ order.payment.method === 'card' ? `Card ending ${order.payment.cardLast4}` : order.payment.method }}</p>
          <MoleculesTotalsTable :totals="order.totals" />
          <div class="oc__btns">
            <AtomsButton to="/">Continue shopping</AtomsButton>
            <AtomsButton v-if="order.userId" variant="secondary" :to="`/account/orders/${order.id}`">View order</AtomsButton>
          </div>
        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.oc { padding-top: 48px; }
.oc__loading { display: grid; place-items: center; padding: 96px; }
.oc__head { text-align: center; display: flex; flex-direction: column; align-items: center; margin-bottom: 40px; }
.oc__grid { display: grid; grid-template-columns: 1fr 380px; gap: 48px; }
.oc__h { font-family: var(--sans); font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; margin-top: 16px; }
.oc__side address { font-style: normal; font-size: 14px; line-height: 1.6; }
.oc__btns { display: grid; gap: 8px; margin-top: 16px; }
@media (max-width: 1023px) { .oc__grid { grid-template-columns: 1fr; } }
</style>
