<script setup lang="ts">
/** Ödeme adım 1: teslimat adresi (kayıtlı adres seçimi veya yeni adres formu) */
import type { Address } from '~/types'
definePageMeta({ checkoutStep: 'address', middleware: ['checkout-step'] })
const auth = useAuthStore()
const addresses = useAddressStore()
const checkout = useCheckoutStore()
const ui = useUiStore()
const selectedId = ref(addresses.defaultAddress?.id ?? '')
const useNew = ref(addresses.list.length === 0)
const saveToBook = ref(true)
watch(() => addresses.list.length, (n) => { if (n && !selectedId.value) { selectedId.value = addresses.defaultAddress?.id ?? ''; useNew.value = false } })

const continueWith = async (a: Address, mail: string): Promise<void> => {
  if (auth.isLoggedIn && useNew.value && saveToBook.value) await addresses.save(a)
  checkout.setAddress(a, auth.user?.email ?? mail)
  await navigateTo('/checkout/shipping')
}
const continueSaved = (): void => {
  const a = addresses.list.find((x) => x.id === selectedId.value)
  if (a) void continueWith(a, auth.user?.email ?? '')
}
</script>

<template>
  <div>
    <h1 class="h">Delivery address</h1>
    <p v-if="!auth.isLoggedIn" class="notice">Checking out as a guest. <button type="button" class="lnk" @click="ui.openModal('login')">Sign in</button> to use saved addresses.</p>
    <template v-if="auth.isLoggedIn && addresses.list.length && !useNew">
      <div class="grid-2">
        <MoleculesAddressCard v-for="a in addresses.list" :key="a.id" :address="a" selectable :selected="a.id === selectedId" :actions="false" @select="selectedId = a.id" />
      </div>
      <div class="row">
        <AtomsButton :disabled="!selectedId" @click="continueSaved">Continue to delivery</AtomsButton>
        <AtomsButton variant="link" @click="useNew = true">Use a new address</AtomsButton>
      </div>
    </template>
    <template v-else>
      <OrganismsAddressForm :initial="checkout.address" :show-label="false" :show-default="false" :show-email="!auth.isLoggedIn" :initial-email="checkout.email" submit-label="Continue to delivery" @submit="continueWith">
        <template #secondary>
          <AtomsCheckbox v-if="auth.isLoggedIn" v-model="saveToBook" label="Save to my address book" />
          <AtomsButton v-if="auth.isLoggedIn && addresses.list.length" variant="link" @click="useNew = false">Use a saved address</AtomsButton>
        </template>
      </OrganismsAddressForm>
    </template>
  </div>
</template>

<style scoped>
.h { font-size: 26px; }
.row { display: flex; gap: 16px; align-items: center; margin-top: 24px; }
.notice { margin-bottom: 20px; }
.lnk { text-decoration: underline; }
</style>
