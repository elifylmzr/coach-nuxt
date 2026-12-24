<script setup lang="ts">
/** Adreslerim — Firestore `addresses`; ekleme/düzenleme modal pencerede */
useSeoMeta({ title: 'My Addresses' })
const addresses = useAddressStore()
const ui = useUiStore()
const toast = useToast()
const remove = async (id: string): Promise<void> => { if (confirm('Delete this address?')) { await addresses.remove(id); toast.show('Address deleted') } }
</script>

<template>
  <div>
    <div class="head"><h2>Addresses</h2><AtomsButton variant="secondary" size="sm" @click="ui.openAddress(null)"><AtomsIcon name="plus" :size="14" /> Add address</AtomsButton></div>
    <MoleculesEmptyState v-if="!addresses.list.length" icon="pin" title="No saved addresses" text="Save an address for faster checkout." action-label="Add an address" @action="ui.openAddress(null)" />
    <div v-else class="grid-2">
      <MoleculesAddressCard v-for="a in addresses.list" :key="a.id" :address="a" @edit="ui.openAddress(a)" @remove="remove(a.id)" />
    </div>
  </div>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
</style>
