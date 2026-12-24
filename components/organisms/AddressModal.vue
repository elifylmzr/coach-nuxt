<script setup lang="ts">
/** Organism: adres ekle/düzenle penceresi */
import type { Address } from '~/types'
const ui = useUiStore()
const addresses = useAddressStore()
const toast = useToast()
const saving = ref(false)
const save = async (a: Address): Promise<void> => {
  saving.value = true
  try { await addresses.save(a); toast.success('Address saved'); ui.closeModal() } catch (e) { toast.error(e instanceof Error ? e.message : 'Could not save address') } finally { saving.value = false }
}
</script>

<template>
  <MoleculesModalShell :open="ui.modal === 'address'" :title="ui.editingAddress ? 'Edit address' : 'Add a new address'" @close="ui.closeModal()">
    <OrganismsAddressForm :key="ui.editingAddress?.id ?? 'new'" :initial="ui.editingAddress" :loading="saving" @submit="save">
      <template #secondary><AtomsButton variant="link" @click="ui.closeModal()">Cancel</AtomsButton></template>
    </OrganismsAddressForm>
  </MoleculesModalShell>
</template>
