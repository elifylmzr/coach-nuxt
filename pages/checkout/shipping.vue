<script setup lang="ts">
/** Ödeme adım 2: kargo yöntemi */
definePageMeta({ checkoutStep: 'shipping', middleware: ['checkout-step'] })
const checkout = useCheckoutStore()
const cart = useCartStore()
onMounted(() => { void checkout.loadShippingMethods() })
const next = async (): Promise<void> => { checkout.complete('shipping'); await navigateTo('/checkout/payment') }
const priceLabel = (price: number, freeOver: number | null): string => (price === 0 || (freeOver !== null && cart.subtotal >= freeOver) ? 'Free' : formatMoney(price))
</script>

<template>
  <div>
    <h1 class="h">Delivery method</h1>
    <div v-if="checkout.address" class="addr">
      <p><strong>Delivering to:</strong> {{ checkout.address.firstName }} {{ checkout.address.lastName }}, {{ checkout.address.line1 }}, {{ checkout.address.city }} {{ checkout.address.postcode }}</p>
      <NuxtLink to="/checkout">Change</NuxtLink>
    </div>
    <AtomsSpinner v-if="!checkout.shippingMethods.length" />
    <fieldset v-else class="methods">
      <legend class="sr-only">Choose a delivery method</legend>
      <div v-for="m in checkout.shippingMethods" :key="m.id" :class="['m', { on: checkout.shippingMethodId === m.id }]">
        <AtomsRadio v-model="checkout.shippingMethodId" name="ship" :value="m.id" :label="m.name">
          <span class="muted m__desc">{{ m.description }}</span>
        </AtomsRadio>
        <strong>{{ priceLabel(m.price, m.freeOver) }}</strong>
      </div>
    </fieldset>
    <div class="row"><AtomsButton @click="next">Continue to payment</AtomsButton><AtomsButton variant="link" to="/checkout">Back</AtomsButton></div>
  </div>
</template>

<style scoped>
.h { font-size: 26px; }
.addr { display: flex; justify-content: space-between; gap: 16px; background: var(--sand); padding: 12px 16px; font-size: 14px; margin-bottom: 24px; }
.addr p { margin: 0; }
.addr a { text-decoration: underline; }
.methods { border: 0; padding: 0; margin: 0; display: grid; gap: 12px; }
.m { display: flex; justify-content: space-between; align-items: flex-start; border: 1px solid var(--line); padding: 18px; font-size: 14px; }
.m.on { border-color: var(--ink); }
.m__desc { font-size: 13px; }
.row { display: flex; gap: 16px; align-items: center; margin-top: 24px; }
</style>
